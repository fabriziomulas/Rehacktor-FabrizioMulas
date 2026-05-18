import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import routes from "../../router/routes";
import { supabase } from "../../database/supabase";
import { useToast } from "../../context/ToastContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      const { email, password } = data;
      
      const { data: authData, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw new Error(signInError.message);

      showToast("Login effettuato con successo! Benvenuto.", "success");
      navigate(routes.home);
      
    } catch (error) {
      showToast("Email o password errati", "error");
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-3 sm:px-4 py-8 sm:py-12">
      
      <div className="w-full max-w-lg">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg mb-4">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Bentornato
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">Accedi al tuo account REHACKTOR</p>
        </div>

        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-700 p-5 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                 Email
              </label>
              <input
                type="email"
                placeholder="tuo@email.com"
                className={`w-full px-4 py-3 rounded-xl bg-gray-700/50 border ${errors.email ? 'border-red-500' : 'border-gray-600'} focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 text-white placeholder:text-gray-500 transition-all duration-200`}
                {...register("email", { 
                  required: "L'email è obbligatoria",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Email non valida"
                  }
                })}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {errors.email.message}
                </p>
              )}
            </div>

            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                 Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className={`w-full px-4 py-3 rounded-xl bg-gray-700/50 border ${errors.password ? 'border-red-500' : 'border-gray-600'} focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 text-white placeholder:text-gray-500 transition-all duration-200`}
                {...register("password", { 
                  required: "La password è obbligatoria",
                  minLength: { value: 6, message: "Minimo 6 caratteri" }
                })}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {errors.password.message}
                </p>
              )}
            </div>

            
            <div className="text-right">
              <a href="#" className="text-sm text-gray-400 hover:text-pink-400 transition-colors">
                Password dimenticata?
              </a>
            </div>

            
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Accesso in corso...
                </span>
              ) : (
                "Accedi"
              )}
            </button>
          </form>

          
          <p className="text-center text-gray-400 mt-6">
            Non hai un account?{" "}
            <Link to={routes.register} className="text-pink-400 hover:text-pink-300 font-medium transition-colors">
              Registrati
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}