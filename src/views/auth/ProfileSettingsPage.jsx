import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import routes from "../../router/routes";
import { supabase } from "../../database/supabase";
import { useAuth } from "../../context/UserContext";
import { useToast } from "../../context/ToastContext";
import defaultAvatar from "../../assets/default-avatar.png";

export default function ProfileSettingsPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user, updateProfile, loading } = useAuth();
  
  
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      username: user?.user_metadata?.username || "",
      firstName: user?.user_metadata?.firstName || "",
      lastName: user?.user_metadata?.lastName || "",
      birthDate: user?.user_metadata?.birthDate || "",
    }
  });

  
  useEffect(() => {
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [file]);

  const onSubmit = async (data) => {
    const result = await updateProfile({
      username: data.username,
      firstName: data.firstName,
      lastName: data.lastName,
      birthDate: data.birthDate,
    });

    if (result.success) {
      showToast("Profilo aggiornato con successo!", "success");
      navigate(routes.profile);
    } else {
      showToast(`Errore: ${result.error}`, "error");
    }
  };

  
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  
  const handleAvatarSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    setUploadingAvatar(true);
    
    try {
      
      const fileExt = file.name.split(".").pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      const filePath = `${user.id}/${fileName}`;

      // Upload su Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
        });

      if (uploadError) throw uploadError;

      
      const { data: publicUrlData } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

      const avatarUrl = publicUrlData.publicUrl;

      // Aggiorna il profilo con il nuovo avatar_url
      const result = await updateProfile({ avatar_url: avatarUrl });

      if (result.success) {
        showToast("Avatar caricato con successo!", "success");
        setFile(null);
        setPreview(null);
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error("Errore upload avatar:", error);
      showToast("Errore durante il caricamento dell'avatar", "error");
    } finally {
      setUploadingAvatar(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-white">Caricamento...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-3 sm:px-4">
        <div className="text-center">
          <p className="text-gray-400 mb-4 text-sm sm:text-base">Devi effettuare il login per modificare il profilo.</p>
          <Link to={routes.login} className="btn bg-gradient-to-r from-purple-600 to-pink-600 border-0 text-white">
            Vai al Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-3 sm:px-4 py-8 sm:py-12">
      <div className="w-full max-w-2xl">
        
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg mb-4 overflow-hidden">
            <img 
              src={preview || defaultAvatar} 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Modifica Profilo
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">Aggiorna i tuoi dati personali e la tua foto</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-700 p-5 sm:p-8">
          
          
          <form onSubmit={handleAvatarSubmit} className="mb-8 pb-6 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Foto Profilo</h3>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-1 w-full">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleFileChange}
                  className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-purple-600 file:to-pink-600 file:text-white hover:file:from-purple-700 hover:file:to-pink-700 w-full text-gray-400"
                />
                <p className="text-gray-500 text-xs mt-2">Formati supportati: JPEG, PNG, WEBP, GIF. Max 5MB.</p>
              </div>
              <button 
                type="submit" 
                disabled={!file || uploadingAvatar}
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploadingAvatar ? "Caricamento..." : "Carica Avatar"}
              </button>
            </div>
            {preview && (
              <div className="mt-4">
                <p className="text-gray-400 text-sm mb-2">Anteprima:</p>
                <img src={preview} alt="Anteprima" className="w-20 h-20 rounded-full object-cover border-2 border-purple-500" />
              </div>
            )}
          </form>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Nome
              </label>
              <input
                type="text"
                placeholder="es. Mario"
                className={`w-full px-4 py-3 rounded-xl bg-gray-700/50 border ${errors.firstName ? 'border-red-500' : 'border-gray-600'} focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 text-white placeholder:text-gray-500 transition-all duration-200 text-sm sm:text-base`}
                {...register("firstName", { 
                  required: "Il nome è obbligatorio",
                  minLength: { value: 2, message: "Minimo 2 caratteri" }
                })}
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Cognome
              </label>
              <input
                type="text"
                placeholder="es. Rossi"
                className={`w-full px-4 py-3 rounded-xl bg-gray-700/50 border ${errors.lastName ? 'border-red-500' : 'border-gray-600'} focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 text-white placeholder:text-gray-500 transition-all duration-200 text-sm sm:text-base`}
                {...register("lastName", { 
                  required: "Il cognome è obbligatorio",
                  minLength: { value: 2, message: "Minimo 2 caratteri" }
                })}
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {errors.lastName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Nome utente
              </label>
              <input
                type="text"
                placeholder="es. GamerPro123"
                className={`w-full px-4 py-3 rounded-xl bg-gray-700/50 border ${errors.username ? 'border-red-500' : 'border-gray-600'} focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 text-white placeholder:text-gray-500 transition-all duration-200 text-sm sm:text-base`}
                {...register("username", { 
                  required: "Il nome utente è obbligatorio",
                  minLength: { value: 3, message: "Minimo 3 caratteri" }
                })}
              />
              {errors.username && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {errors.username.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email (non modificabile)
              </label>
              <div className="w-full px-4 py-3 rounded-xl bg-gray-700/30 border border-gray-600 text-gray-400 text-sm sm:text-base">
                {user.email}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Data di nascita
              </label>
              <input
                type="date"
                className={`w-full px-4 py-3 rounded-xl bg-gray-700/50 border ${errors.birthDate ? 'border-red-500' : 'border-gray-600'} focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 text-white transition-all duration-200 text-sm sm:text-base`}
                {...register("birthDate")}
              />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full mt-4 sm:mt-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              {isSubmitting ? " Salvataggio in corso..." : " Salva modifiche"}
            </button>
          </form>

          <p className="text-center text-gray-400 mt-6">
            <Link to={routes.profile} className="text-pink-400 hover:text-pink-300 font-medium transition-colors text-sm sm:text-base">
              ← Torna al profilo
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}