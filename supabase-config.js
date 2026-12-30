// Configuration publique de Révision RCL.
// Ne jamais ajouter de clé secrète ou service_role dans ce fichier.
(() => {
  const url = "https://dilkcjurszyvkynclbni.supabase.co";
  const publishableKey = "sb_publishable_2BLfmt4rYGxjnmpQTqpWjA_gOTU_t2p";

  window.rclSupabase = null;

  if (window.supabase?.createClient) {
    try {
      window.rclSupabase = window.supabase.createClient(url, publishableKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false,
          storageKey: "revisionRCL_auth_v1"
        }
      });
    } catch (error) {
      console.error("Initialisation de la connexion impossible", error);
    }
  }
})();
