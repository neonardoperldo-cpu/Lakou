import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState, useEffect, useRef, useCallback, useContext, createContext } from "react";
import { Heart, Share2, Wallet, User, Home, Compass, Lock, Globe, Shield, Trash2, Play, MoreVertical, Menu, Settings, CircleDollarSign, Clock3, CheckCircle2, TrendingUp, Award, Target, Radio, Scissors, Sparkles, FolderHeart, GraduationCap, Users as UsersIcon, Flame, MessageCircle, Flag, BadgeCheck, ChevronRight, ChevronDown, X, Plus, Info, ArrowLeft, Mail, Bell, Search, Send, Eye, MapPin, Link2, ImagePlus, Pencil, Dumbbell, Music, Laugh, Cpu, RefreshCw, LayoutGrid } from "lucide-react";
/* ---------------------------------------------------------
   LAKOU — plateforme vidéo courte avec monétisation par vue
   Beta prototype: persistence via window.storage (shared)
--------------------------------------------------------- */
// Monetization is intentionally disabled until real ad revenue, fraud checks,
// server-side view validation, and a payout provider are connected.
const RATE_PER_VIEW = 0;
const MILESTONE = 1000;
// Admin access is intentionally disabled in this frontend-only prototype.
// A real admin role must be enforced by a trusted backend, never by a client password.
const DARK = {
    bg: "#0B0A0F", bg2: "#111015", card: "#1B1921", edge: "#2D2A37",
    teal: "#8B2CF0", sunset: "#E0249A", gold: "#C4A1FF", cream: "#FFFFFF", muted: "#A9A6B3",
};
const LIGHT = {
    bg: "#FFFFFF", bg2: "#FAF9FC", card: "#F2F0F7", edge: "#E2DEEC",
    teal: "#6D16D9", sunset: "#B81B80", gold: "#5B21B6", cream: "#14121A", muted: "#5F5B6B",
};
const ThemeCtx = createContext(DARK);
const useTheme = () => useContext(ThemeCtx);
const LANGS = ["fr", "en", "es", "ht", "pt"];
const LANG_NAMES = { fr: "Français", en: "English", es: "Español", ht: "Kreyòl", pt: "Português" };
const LEVELS = [
    { key: "bronze", min: 0, label: { fr: "Bronze", en: "Bronze", es: "Bronce", ht: "Bwonz", pt: "Bronze" } },
    { key: "silver", min: 5000, label: { fr: "Argent", en: "Silver", es: "Plata", ht: "Ajan", pt: "Prata" } },
    { key: "gold", min: 20000, label: { fr: "Or", en: "Gold", es: "Oro", ht: "Lò", pt: "Ouro" } },
    { key: "platinum", min: 100000, label: { fr: "Platine", en: "Platinum", es: "Platino", ht: "Platin", pt: "Platina" } },
    { key: "diamond", min: 500000, label: { fr: "Diamant", en: "Diamond", es: "Diamante", ht: "Dyaman", pt: "Diamante" } },
];
const LEVEL_COLORS = { bronze: "#cd7f32", silver: "#c7d1d6", gold: "#C4A1FF", platinum: "#E3D7FF", diamond: "#D6C2FF" };
function getLevelInfo(totalViews) {
    let idx = 0;
    for (let i = 0; i < LEVELS.length; i++)
        if (totalViews >= LEVELS[i].min)
            idx = i;
    const cur = LEVELS[idx];
    const next = LEVELS[idx + 1];
    const progress = next ? Math.min(100, ((totalViews - cur.min) / (next.min - cur.min)) * 100) : 100;
    return { cur, next, progress, idx };
}
function seedHash(str) {
    let h = 0;
    for (let i = 0; i < String(str).length; i++)
        h = (h * 31 + str.charCodeAt(i)) | 0;
    return Math.abs(h);
}
const T = {
    fr: {
        appName: "Lakou", tagline: "L'espace où chaque vue compte",
        tabFeed: "Le Courant", tabDiscover: "Découvrir", tabUpload: "Publier", tabWallet: "Portefeuille", tabProfile: "Profil",
        login: "Se connecter", signup: "Créer un compte", username: "Nom d'utilisateur", password: "Mot de passe",
        logout: "Déconnexion", welcomeBack: "Content de te revoir", joinNow: "Rejoins Lakou",
        needAccount: "Pas encore de compte ?", haveAccount: "Déjà un compte ?",
        continueGoogle: "Continuer avec Google", continueEmail: "Continuer avec Email", continuePhone: "Continuer avec téléphone",
        orDivider: "ou", phoneNumber: "Numéro de téléphone", phonePlaceholder: "+509 00 00 0000",
        sendCode: "Envoyer le code", resendCode: "Renvoyer le code", verificationCode: "Code de vérification",
        verifyCode: "Vérifier", wrongCode: "Code incorrect", codeSentDemo: "Code de démo envoyé : ",
        demoModeGoogle: "Mode démo — simule Google sans vraie authentification. Lakou ne reçoit jamais ton mot de passe Gmail.",
        demoModeSms: "Mode démo — aucun SMS réel n'est envoyé.",
        forgotPasswordLink: "Mot de passe oublié ?", recoveryTitle: "Récupération de compte",
        recoveryDesc: "Entre ton nom d'utilisateur pour recevoir un code de vérification.",
        recoveryUsernameLabel: "Nom d'utilisateur", recoverySendCode: "Envoyer le code",
        newPasswordLabel: "Nouveau mot de passe", resetPasswordBtn: "Réinitialiser le mot de passe",
        passwordResetSuccess: "Mot de passe réinitialisé avec succès", userNotFound: "Aucun compte avec ce nom d'utilisateur",
        backBtn: "Retour", useAnotherAccount: "Utiliser un autre compte", chooseGoogleAccount: "Choisis un compte",
        onboardingTitle: "Bienvenue sur Lakou", onboardingSubtitle: "Choisis tes centres d'intérêt pour préparer ton fil",
        interestsPick: "Centres d'intérêt", continueBtn: "Continuer", skipBtn: "Passer",
        interestSport: "Sport", interestMotivation: "Motivation", interestMusic: "Musique",
        interestHumor: "Humour", interestTech: "Technologie", interestEducation: "Éducation",
        devicesTitle: "Appareils connectés", thisDevice: "Cet appareil", removeDeviceBtn: "Retirer",
        deviceRemoved: "Appareil retiré", noDevices: "Aucun appareil enregistré.",
        methodGoogle: "Google", methodEmail: "Email", methodPhone: "Téléphone",
        views: "vues", nextMilestone: "vues avant le prochain palier de 0,50 $",
        like: "J'aime", share: "Partager", linkCopied: "Lien copié",
        uploadTitle: "Publier une vidéo", uploadDesc: "Description", uploadBtn: "Publier (aperçu local)",
        chooseFile: "Choisis une vidéo", rateNote: "1 000 vues = 0,50 $ · 0,0005 $ par vue",
        walletTitle: "Portefeuille", walletPending: "Gains en attente", walletNote: "Les paiements réels seront activés dès que le compte marchand sera vérifié.",
        myVideos: "Mes vidéos", noVideos: "Aucune vidéo publiée pour l'instant.",
        profileTitle: "Profil", language: "Langue", adminAccess: "Accès administrateur",
        adminLogin: "Connexion administrateur", adminPasswordLabel: "Mot de passe administrateur",
        adminDashboard: "Tableau de bord", totalUsers: "Utilisateurs", totalVideos: "Vidéos", totalViews: "Vues totales",
        totalRevenuePotential: "Revenu potentiel (vues × taux)", deleteVideo: "Supprimer", backToSite: "Retour au site",
        errorRequired: "Remplis tous les champs", errorTaken: "Ce nom d'utilisateur existe déjà", errorInvalid: "Identifiants invalides",
        errorWrongPass: "Mot de passe incorrect", loading: "Chargement…", videosLabel: "vidéos", banned: "Ce compte est suspendu.",
        more: "Plus", dashTitle: "Tableau de bord créateur", statWatchTime: "Temps de visionnage", statRetention: "Rétention",
        statComments: "Commentaires", statShares: "Partages", statFollowers: "Abonnés", statRevenue: "Revenu estimé",
        statRevenueHistory: "Historique des gains", minutes: "min", level: "Niveau", next: "prochain niveau",
        missionsTitle: "Missions", missionPost2: "Publier 2 vidéos aujourd'hui", missionReachViews: "Atteindre 500 vues cumulées",
        missionGetComments: "Recevoir 5 commentaires", missionGrowCommunity: "Obtenir 10 abonnés",
        missionClaim: "Réclamer", missionDone: "Complétée", trendingTitle: "Tendances", trendingSubtitle: "Ce qui bouge en ce moment",
        topTitle: "Meilleurs créateurs", periodToday: "Aujourd'hui", periodWeek: "Semaine", periodMonth: "Mois",
        estimateNote: "Classement estimé à partir des données disponibles.", badgeVerified: "Créateur vérifié",
        badgeTop: "Top créateur", badgeRising: "En pleine ascension", badgeEarly: "Membre fondateur",
        requestVerifyBtn: "Demander la vérification", verifyPending: "Demande en attente", verifySubmitted: "Demande envoyée",
        analyticsTitle: "Analytique avancée", startRate: "Taux de démarrage", completionRate: "Taux de complétion",
        dropoff: "Abandon vers", rewatch: "Revisionnages", trafficSource: "Source principale", atSecond: "s",
        collectionsTitle: "Collections", newCollection: "Nouvelle collection", collectionName: "Nom de la collection",
        addToCollection: "Ajouter à une collection", removeFromCollection: "Retirer", noCollections: "Aucune collection pour l'instant.",
        createBtn: "Créer", aiToolsTitle: "Outils IA", aiGenerate: "Générer des suggestions", aiCaption: "Légende suggérée",
        aiHashtags: "Hashtags suggérés", aiTitle2: "Titre suggéré", aiTips: "Conseils de rétention", aiLoading: "L'IA réfléchit…",
        aiError: "Impossible de générer des suggestions pour l'instant.", useSuggestion: "Utiliser",
        dupWarning: "Ce contenu ressemble beaucoup à une vidéo existante. Il pourra être examiné.",
        flaggedLabel: "Signalé", actionWarn: "Avertir", actionRemoveMonetization: "Retirer la monétisation",
        actionRemoveVideo: "Supprimer la vidéo", actionBan: "Suspendre le compte", moderationQueue: "File de modération",
        academyTitle: "Académie créateur", lessonComplete: "Marquer comme lu",
        whyTitle: "Pourquoi je vois ça ?", whyInterest: "Basé sur les vidéos que tu regardes", whyLang: "Dans ta langue préférée",
        whyHistory: "Similaire à ton historique récent", whyEngagement: "Fort engagement en ce moment", why: "Pourquoi ?",
        communityTitle: "Communauté", reportContent: "Signaler ce contenu", reportUser: "Signaler ce compte",
        communityRules: "Règles de la communauté", reportSubmitted: "Signalement envoyé", reportsQueue: "Signalements",
        resolveReport: "Marquer résolu", streakTitle: "Série de connexion", streakDays: "jours d'affilée",
        streakKeepGoing: "Reviens demain pour continuer ta série !", securityTitle: "Sécurité", twoFA: "Double authentification",
        twoFAOn: "Activée", twoFAOff: "Désactivée", liveTitle: "Live", liveDemo: "Démo — bientôt disponible",
        liveStart: "Démarrer un Live", liveNotAvailable: "La diffusion en direct nécessite une infrastructure serveur qui n'est pas encore connectée. Ceci est un aperçu de l'interface.",
        liveEligible: "Éligible (niveau Or et plus)", liveNotEligible: "Atteins le niveau Or pour débloquer le Live",
        editorTitle: "Éditeur vidéo", editorTrim: "Découper", editorText: "Ajouter du texte", editorMusic: "Musique",
        editorFilter: "Filtre", editorSpeed: "Vitesse", editorApply: "Appliquer", editorDemoNote: "Aperçu de l'interface — le traitement vidéo réel n'est pas encore branché.",
        lightMode: "Mode clair", darkMode: "Mode sombre", comment: "Commentaire", comments: "commentaires",
        addComment: "Ajouter un commentaire…", send: "Envoyer", follow: "Suivre", unfollow: "Suivi", followers: "abonnés",
        points: "points", close: "Fermer", cancel: "Annuler", save: "Enregistrer", confirm: "Confirmer",
        moreHubTitle: "Espace créateur", rules1: "Sois respectueux — aucun harcèlement ni discours haineux.",
        rules2: "Ne publie pas de contenu copié sans autorisation.", rules3: "Le contenu illégal ou dangereux est interdit.",
        rules4: "Les faux comptes et l'engagement artificiel ne sont pas tolérés.",
        storiesTitle: "Stories", addStory: "Ajouter une story", storyPlaceholder: "Écris quelque chose…",
        noStories: "Aucune story active pour le moment.", storyViews: "vues", storyPosted: "Story publiée",
        replyToStoryPlaceholder: "Répondre à la story…", storyExpires: "Disparaît dans 24 h",
        notifTitle: "Notifications", noNotifications: "Aucune notification pour l'instant.", markAllRead: "Tout marquer comme lu",
        nfFollow: "a commencé à te suivre", nfLike: "a aimé ta vidéo", nfComment: "a commenté ta vidéo",
        nfMention: "t'a mentionné dans un commentaire", nfMessage: "t'a envoyé un message", nfStoryLike: "a aimé ta story",
        nfStoryReply: "a répondu à ta story",
        chatsTitle: "Messages", noChats: "Aucune conversation pour l'instant. Démarre une discussion depuis un profil.",
        typeMessage: "Écris un message…", chatEmpty: "Dis bonjour 👋", messageSent: "Message envoyé",
        searchTitle: "Rechercher", searchPlaceholder: "Utilisateurs, vidéos, hashtags…", noResults: "Aucun résultat.",
        resultUsers: "Comptes", resultVideos: "Vidéos", resultHashtags: "Hashtags",
        editProfileTitle: "Modifier le profil", displayNameLabel: "Nom affiché", bioLabel: "Bio",
        bioPlaceholder: "Parle un peu de toi…", locationLabel: "Localisation", locationPlaceholder: "Ville, pays",
        linkLabel: "Lien (réseau social)", linkPlaceholder: "https://…", coverLabel: "Photo de couverture",
        saveChanges: "Enregistrer", editProfileBtn: "Modifier le profil", coverPickHint: "Choisis une couleur de couverture",
        startChat: "Envoyer un message", noBio: "Aucune bio pour l'instant.",
    },
    en: {
        appName: "Lakou", tagline: "The space where every view counts",
        tabFeed: "The Flow", tabDiscover: "Discover", tabUpload: "Post", tabWallet: "Wallet", tabProfile: "Profile",
        login: "Log in", signup: "Sign up", username: "Username", password: "Password",
        logout: "Log out", welcomeBack: "Welcome back", joinNow: "Join Lakou",
        needAccount: "No account yet?", haveAccount: "Already have an account?",
        continueGoogle: "Continue with Google", continueEmail: "Continue with Email", continuePhone: "Continue with phone",
        orDivider: "or", phoneNumber: "Phone number", phonePlaceholder: "+1 000 000 0000",
        sendCode: "Send code", resendCode: "Resend code", verificationCode: "Verification code",
        verifyCode: "Verify", wrongCode: "Wrong code", codeSentDemo: "Demo code sent: ",
        demoModeGoogle: "Demo mode — simulates Google without real authentication. Lakou never receives your Gmail password.",
        demoModeSms: "Demo mode — no real SMS is sent.",
        forgotPasswordLink: "Forgot password?", recoveryTitle: "Account recovery",
        recoveryDesc: "Enter your username to receive a verification code.",
        recoveryUsernameLabel: "Username", recoverySendCode: "Send code",
        newPasswordLabel: "New password", resetPasswordBtn: "Reset password",
        passwordResetSuccess: "Password reset successfully", userNotFound: "No account with that username",
        backBtn: "Back", useAnotherAccount: "Use another account", chooseGoogleAccount: "Choose an account",
        onboardingTitle: "Welcome to Lakou", onboardingSubtitle: "Pick your interests to set up your feed",
        interestsPick: "Interests", continueBtn: "Continue", skipBtn: "Skip",
        interestSport: "Sports", interestMotivation: "Motivation", interestMusic: "Music",
        interestHumor: "Comedy", interestTech: "Technology", interestEducation: "Education",
        devicesTitle: "Connected devices", thisDevice: "This device", removeDeviceBtn: "Remove",
        deviceRemoved: "Device removed", noDevices: "No devices on record.",
        methodGoogle: "Google", methodEmail: "Email", methodPhone: "Phone",
        views: "views", nextMilestone: "views to the next $0.50 milestone",
        like: "Like", share: "Share", linkCopied: "Link copied",
        uploadTitle: "Post a video", uploadDesc: "Description", uploadBtn: "Publish (local preview)",
        chooseFile: "Choose a video", rateNote: "1,000 views = $0.50 · $0.0005 per view",
        walletTitle: "Wallet", walletPending: "Pending earnings", walletNote: "Real payouts activate once the merchant account is verified.",
        myVideos: "My videos", noVideos: "No videos posted yet.",
        profileTitle: "Profile", language: "Language", adminAccess: "Admin access",
        adminLogin: "Admin login", adminPasswordLabel: "Admin password",
        adminDashboard: "Dashboard", totalUsers: "Users", totalVideos: "Videos", totalViews: "Total views",
        totalRevenuePotential: "Potential revenue (views × rate)", deleteVideo: "Delete", backToSite: "Back to site",
        errorRequired: "Fill in all fields", errorTaken: "That username is already taken", errorInvalid: "Invalid credentials",
        errorWrongPass: "Wrong password", loading: "Loading…", videosLabel: "videos", banned: "This account is suspended.",
        more: "More", dashTitle: "Creator dashboard", statWatchTime: "Watch time", statRetention: "Retention",
        statComments: "Comments", statShares: "Shares", statFollowers: "Followers", statRevenue: "Estimated revenue",
        statRevenueHistory: "Earnings history", minutes: "min", level: "Level", next: "next level",
        missionsTitle: "Missions", missionPost2: "Post 2 videos today", missionReachViews: "Reach 500 cumulative views",
        missionGetComments: "Get 5 comments", missionGrowCommunity: "Get 10 followers",
        missionClaim: "Claim", missionDone: "Completed", trendingTitle: "Trending", trendingSubtitle: "What's moving right now",
        topTitle: "Top creators", periodToday: "Today", periodWeek: "Week", periodMonth: "Month",
        estimateNote: "Ranking estimated from available data.", badgeVerified: "Verified creator",
        badgeTop: "Top creator", badgeRising: "Rising creator", badgeEarly: "Early member",
        requestVerifyBtn: "Request verification", verifyPending: "Request pending", verifySubmitted: "Request sent",
        analyticsTitle: "Advanced analytics", startRate: "Start rate", completionRate: "Completion rate",
        dropoff: "Drop-off at", rewatch: "Rewatches", trafficSource: "Top traffic source", atSecond: "s",
        collectionsTitle: "Collections", newCollection: "New collection", collectionName: "Collection name",
        addToCollection: "Add to collection", removeFromCollection: "Remove", noCollections: "No collections yet.",
        createBtn: "Create", aiToolsTitle: "AI tools", aiGenerate: "Generate suggestions", aiCaption: "Suggested caption",
        aiHashtags: "Suggested hashtags", aiTitle2: "Suggested title", aiTips: "Retention tips", aiLoading: "AI is thinking…",
        aiError: "Couldn't generate suggestions right now.", useSuggestion: "Use",
        dupWarning: "This content looks a lot like an existing video. It may be reviewed.",
        flaggedLabel: "Flagged", actionWarn: "Warn", actionRemoveMonetization: "Remove monetization",
        actionRemoveVideo: "Delete video", actionBan: "Suspend account", moderationQueue: "Moderation queue",
        academyTitle: "Creator academy", lessonComplete: "Mark as read",
        whyTitle: "Why am I seeing this?", whyInterest: "Based on videos you watch", whyLang: "In your preferred language",
        whyHistory: "Similar to your recent history", whyEngagement: "High engagement right now", why: "Why?",
        communityTitle: "Community", reportContent: "Report this content", reportUser: "Report this account",
        communityRules: "Community rules", reportSubmitted: "Report submitted", reportsQueue: "Reports",
        resolveReport: "Mark resolved", streakTitle: "Login streak", streakDays: "days in a row",
        streakKeepGoing: "Come back tomorrow to keep your streak going!", securityTitle: "Security", twoFA: "Two-factor authentication",
        twoFAOn: "On", twoFAOff: "Off", liveTitle: "Live", liveDemo: "Demo — coming soon",
        liveStart: "Start a Live", liveNotAvailable: "Live streaming needs server infrastructure that isn't connected yet. This is an interface preview only.",
        liveEligible: "Eligible (Gold level and up)", liveNotEligible: "Reach Gold level to unlock Live",
        editorTitle: "Video editor", editorTrim: "Trim", editorText: "Add text", editorMusic: "Music",
        editorFilter: "Filter", editorSpeed: "Speed", editorApply: "Apply", editorDemoNote: "Interface preview — real video processing isn't wired up yet.",
        lightMode: "Light mode", darkMode: "Dark mode", comment: "Comment", comments: "comments",
        addComment: "Add a comment…", send: "Send", follow: "Follow", unfollow: "Following", followers: "followers",
        points: "points", close: "Close", cancel: "Cancel", save: "Save", confirm: "Confirm",
        moreHubTitle: "Creator hub", rules1: "Be respectful — no harassment or hate speech.",
        rules2: "Don't post copied content without permission.", rules3: "Illegal or dangerous content is not allowed.",
        rules4: "Fake accounts and artificial engagement aren't tolerated.",
        storiesTitle: "Stories", addStory: "Add a story", storyPlaceholder: "Write something…",
        noStories: "No active stories right now.", storyViews: "views", storyPosted: "Story posted",
        replyToStoryPlaceholder: "Reply to the story…", storyExpires: "Disappears in 24h",
        notifTitle: "Notifications", noNotifications: "No notifications yet.", markAllRead: "Mark all as read",
        nfFollow: "started following you", nfLike: "liked your video", nfComment: "commented on your video",
        nfMention: "mentioned you in a comment", nfMessage: "sent you a message", nfStoryLike: "liked your story",
        nfStoryReply: "replied to your story",
        chatsTitle: "Messages", noChats: "No conversations yet. Start one from a profile.",
        typeMessage: "Write a message…", chatEmpty: "Say hello 👋", messageSent: "Message sent",
        searchTitle: "Search", searchPlaceholder: "Users, videos, hashtags…", noResults: "No results.",
        resultUsers: "Accounts", resultVideos: "Videos", resultHashtags: "Hashtags",
        editProfileTitle: "Edit profile", displayNameLabel: "Display name", bioLabel: "Bio",
        bioPlaceholder: "Tell people about yourself…", locationLabel: "Location", locationPlaceholder: "City, country",
        linkLabel: "Link (social)", linkPlaceholder: "https://…", coverLabel: "Cover photo",
        saveChanges: "Save", editProfileBtn: "Edit profile", coverPickHint: "Choose a cover color",
        startChat: "Send a message", noBio: "No bio yet.",
    },
    es: {
        appName: "Lakou", tagline: "El espacio donde cada vista cuenta",
        tabFeed: "La Corriente", tabDiscover: "Descubrir", tabUpload: "Publicar", tabWallet: "Billetera", tabProfile: "Perfil",
        login: "Iniciar sesión", signup: "Crear cuenta", username: "Usuario", password: "Contraseña",
        logout: "Cerrar sesión", welcomeBack: "Bienvenido de nuevo", joinNow: "Únete a Lakou",
        needAccount: "¿Sin cuenta?", haveAccount: "¿Ya tienes cuenta?",
        continueGoogle: "Continuar con Google", continueEmail: "Continuar con Email", continuePhone: "Continuar con teléfono",
        orDivider: "o", phoneNumber: "Número de teléfono", phonePlaceholder: "+52 000 000 0000",
        sendCode: "Enviar código", resendCode: "Reenviar código", verificationCode: "Código de verificación",
        verifyCode: "Verificar", wrongCode: "Código incorrecto", codeSentDemo: "Código de demo enviado: ",
        demoModeGoogle: "Modo demo — simula Google sin autenticación real. Lakou nunca recibe tu contraseña de Gmail.",
        demoModeSms: "Modo demo — no se envía ningún SMS real.",
        forgotPasswordLink: "¿Olvidaste tu contraseña?", recoveryTitle: "Recuperación de cuenta",
        recoveryDesc: "Ingresa tu usuario para recibir un código de verificación.",
        recoveryUsernameLabel: "Usuario", recoverySendCode: "Enviar código",
        newPasswordLabel: "Nueva contraseña", resetPasswordBtn: "Restablecer contraseña",
        passwordResetSuccess: "Contraseña restablecida con éxito", userNotFound: "No hay ninguna cuenta con ese usuario",
        backBtn: "Volver", useAnotherAccount: "Usar otra cuenta", chooseGoogleAccount: "Elige una cuenta",
        onboardingTitle: "Bienvenido a Lakou", onboardingSubtitle: "Elige tus intereses para preparar tu feed",
        interestsPick: "Intereses", continueBtn: "Continuar", skipBtn: "Omitir",
        interestSport: "Deportes", interestMotivation: "Motivación", interestMusic: "Música",
        interestHumor: "Comedia", interestTech: "Tecnología", interestEducation: "Educación",
        devicesTitle: "Dispositivos conectados", thisDevice: "Este dispositivo", removeDeviceBtn: "Quitar",
        deviceRemoved: "Dispositivo eliminado", noDevices: "No hay dispositivos registrados.",
        methodGoogle: "Google", methodEmail: "Email", methodPhone: "Teléfono",
        views: "vistas", nextMilestone: "vistas para el próximo hito de $0.50",
        like: "Me gusta", share: "Compartir", linkCopied: "Enlace copiado",
        uploadTitle: "Publicar un video", uploadDesc: "Descripción", uploadBtn: "Publicar (vista local)",
        chooseFile: "Elige un video", rateNote: "1.000 vistas = $0.50 · $0.0005 por vista",
        walletTitle: "Billetera", walletPending: "Ganancias pendientes", walletNote: "Los pagos reales se activarán al verificar la cuenta comercial.",
        myVideos: "Mis videos", noVideos: "Aún no hay videos publicados.",
        profileTitle: "Perfil", language: "Idioma", adminAccess: "Acceso de administrador",
        adminLogin: "Acceso admin", adminPasswordLabel: "Contraseña de administrador",
        adminDashboard: "Panel", totalUsers: "Usuarios", totalVideos: "Videos", totalViews: "Vistas totales",
        totalRevenuePotential: "Ingreso potencial (vistas × tasa)", deleteVideo: "Eliminar", backToSite: "Volver al sitio",
        errorRequired: "Completa todos los campos", errorTaken: "Ese usuario ya existe", errorInvalid: "Credenciales inválidas",
        errorWrongPass: "Contraseña incorrecta", loading: "Cargando…", videosLabel: "videos", banned: "Esta cuenta está suspendida.",
        more: "Más", dashTitle: "Panel del creador", statWatchTime: "Tiempo visto", statRetention: "Retención",
        statComments: "Comentarios", statShares: "Compartidos", statFollowers: "Seguidores", statRevenue: "Ingreso estimado",
        statRevenueHistory: "Historial de ganancias", minutes: "min", level: "Nivel", next: "siguiente nivel",
        missionsTitle: "Misiones", missionPost2: "Publicar 2 videos hoy", missionReachViews: "Llegar a 500 vistas acumuladas",
        missionGetComments: "Recibir 5 comentarios", missionGrowCommunity: "Conseguir 10 seguidores",
        missionClaim: "Reclamar", missionDone: "Completada", trendingTitle: "Tendencias", trendingSubtitle: "Lo que se mueve ahora",
        topTitle: "Mejores creadores", periodToday: "Hoy", periodWeek: "Semana", periodMonth: "Mes",
        estimateNote: "Ranking estimado con los datos disponibles.", badgeVerified: "Creador verificado",
        badgeTop: "Top creador", badgeRising: "En ascenso", badgeEarly: "Miembro fundador",
        requestVerifyBtn: "Solicitar verificación", verifyPending: "Solicitud pendiente", verifySubmitted: "Solicitud enviada",
        analyticsTitle: "Analítica avanzada", startRate: "Tasa de inicio", completionRate: "Tasa de finalización",
        dropoff: "Abandono en", rewatch: "Reproducciones repetidas", trafficSource: "Fuente principal", atSecond: "s",
        collectionsTitle: "Colecciones", newCollection: "Nueva colección", collectionName: "Nombre de la colección",
        addToCollection: "Añadir a colección", removeFromCollection: "Quitar", noCollections: "Aún no hay colecciones.",
        createBtn: "Crear", aiToolsTitle: "Herramientas IA", aiGenerate: "Generar sugerencias", aiCaption: "Descripción sugerida",
        aiHashtags: "Hashtags sugeridos", aiTitle2: "Título sugerido", aiTips: "Consejos de retención", aiLoading: "La IA está pensando…",
        aiError: "No se pudieron generar sugerencias ahora.", useSuggestion: "Usar",
        dupWarning: "Este contenido se parece mucho a un video existente. Podría ser revisado.",
        flaggedLabel: "Marcado", actionWarn: "Advertir", actionRemoveMonetization: "Quitar monetización",
        actionRemoveVideo: "Eliminar video", actionBan: "Suspender cuenta", moderationQueue: "Cola de moderación",
        academyTitle: "Academia del creador", lessonComplete: "Marcar como leído",
        whyTitle: "¿Por qué veo esto?", whyInterest: "Basado en los videos que ves", whyLang: "En tu idioma preferido",
        whyHistory: "Similar a tu historial reciente", whyEngagement: "Mucho engagement ahora mismo", why: "¿Por qué?",
        communityTitle: "Comunidad", reportContent: "Reportar este contenido", reportUser: "Reportar esta cuenta",
        communityRules: "Reglas de la comunidad", reportSubmitted: "Reporte enviado", reportsQueue: "Reportes",
        resolveReport: "Marcar resuelto", streakTitle: "Racha de conexión", streakDays: "días seguidos",
        streakKeepGoing: "¡Vuelve mañana para seguir tu racha!", securityTitle: "Seguridad", twoFA: "Autenticación de dos factores",
        twoFAOn: "Activada", twoFAOff: "Desactivada", liveTitle: "Live", liveDemo: "Demo — próximamente",
        liveStart: "Iniciar un Live", liveNotAvailable: "La transmisión en vivo necesita infraestructura de servidor que aún no está conectada. Esto es solo una vista previa.",
        liveEligible: "Elegible (nivel Oro o superior)", liveNotEligible: "Llega al nivel Oro para desbloquear Live",
        editorTitle: "Editor de video", editorTrim: "Recortar", editorText: "Añadir texto", editorMusic: "Música",
        editorFilter: "Filtro", editorSpeed: "Velocidad", editorApply: "Aplicar", editorDemoNote: "Vista previa de la interfaz — el procesamiento real aún no está conectado.",
        lightMode: "Modo claro", darkMode: "Modo oscuro", comment: "Comentario", comments: "comentarios",
        addComment: "Añadir un comentario…", send: "Enviar", follow: "Seguir", unfollow: "Siguiendo", followers: "seguidores",
        points: "puntos", close: "Cerrar", cancel: "Cancelar", save: "Guardar", confirm: "Confirmar",
        moreHubTitle: "Espacio del creador", rules1: "Sé respetuoso — nada de acoso ni discurso de odio.",
        rules2: "No publiques contenido copiado sin permiso.", rules3: "El contenido ilegal o peligroso no está permitido.",
        rules4: "No se toleran cuentas falsas ni engagement artificial.",
        storiesTitle: "Historias", addStory: "Añadir una historia", storyPlaceholder: "Escribe algo…",
        noStories: "No hay historias activas ahora mismo.", storyViews: "vistas", storyPosted: "Historia publicada",
        replyToStoryPlaceholder: "Responder a la historia…", storyExpires: "Desaparece en 24 h",
        notifTitle: "Notificaciones", noNotifications: "Sin notificaciones por ahora.", markAllRead: "Marcar todo como leído",
        nfFollow: "empezó a seguirte", nfLike: "le gustó tu video", nfComment: "comentó tu video",
        nfMention: "te mencionó en un comentario", nfMessage: "te envió un mensaje", nfStoryLike: "le gustó tu historia",
        nfStoryReply: "respondió a tu historia",
        chatsTitle: "Mensajes", noChats: "Aún no hay conversaciones. Inicia una desde un perfil.",
        typeMessage: "Escribe un mensaje…", chatEmpty: "Di hola 👋", messageSent: "Mensaje enviado",
        searchTitle: "Buscar", searchPlaceholder: "Usuarios, videos, hashtags…", noResults: "Sin resultados.",
        resultUsers: "Cuentas", resultVideos: "Videos", resultHashtags: "Hashtags",
        editProfileTitle: "Editar perfil", displayNameLabel: "Nombre visible", bioLabel: "Bio",
        bioPlaceholder: "Cuéntanos sobre ti…", locationLabel: "Ubicación", locationPlaceholder: "Ciudad, país",
        linkLabel: "Enlace (red social)", linkPlaceholder: "https://…", coverLabel: "Foto de portada",
        saveChanges: "Guardar", editProfileBtn: "Editar perfil", coverPickHint: "Elige un color de portada",
        startChat: "Enviar un mensaje", noBio: "Sin biografía por ahora.",
    },
    ht: {
        appName: "Lakou", tagline: "Espas kote chak view konte",
        tabFeed: "Kouran an", tabDiscover: "Dekouvri", tabUpload: "Pibliye", tabWallet: "Pòtfèy", tabProfile: "Pwofil",
        login: "Konekte", signup: "Kreye kont", username: "Non itilizatè", password: "Modpas",
        logout: "Dekonekte", welcomeBack: "Kontan wè w ankò", joinNow: "Rejwenn Lakou",
        needAccount: "Ou pa gen kont?", haveAccount: "Ou gen kont deja?",
        continueGoogle: "Kontinye ak Google", continueEmail: "Kontinye ak Email", continuePhone: "Kontinye ak telefòn",
        orDivider: "oswa", phoneNumber: "Nimewo telefòn", phonePlaceholder: "+509 00 00 0000",
        sendCode: "Voye kòd la", resendCode: "Voye kòd la ankò", verificationCode: "Kòd verifikasyon",
        verifyCode: "Verifye", wrongCode: "Kòd pa kòrèk", codeSentDemo: "Kòd demo voye : ",
        demoModeGoogle: "Mòd demo — simile Google san vrè otantifikasyon. Lakou pa janm resevwa modpas Gmail ou.",
        demoModeSms: "Mòd demo — pa gen okenn SMS reyèl ki voye.",
        forgotPasswordLink: "Bliye modpas?", recoveryTitle: "Rekiperasyon kont",
        recoveryDesc: "Antre non itilizatè ou pou resevwa yon kòd verifikasyon.",
        recoveryUsernameLabel: "Non itilizatè", recoverySendCode: "Voye kòd la",
        newPasswordLabel: "Nouvo modpas", resetPasswordBtn: "Chanje modpas",
        passwordResetSuccess: "Modpas chanje avèk siksè", userNotFound: "Pa gen okenn kont ak non itilizatè sa a",
        backBtn: "Tounen", useAnotherAccount: "Itilize yon lòt kont", chooseGoogleAccount: "Chwazi yon kont",
        onboardingTitle: "Byenveni sou Lakou", onboardingSubtitle: "Chwazi enterè ou pou prepare fil ou",
        interestsPick: "Enterè", continueBtn: "Kontinye", skipBtn: "Sote",
        interestSport: "Espò", interestMotivation: "Motivasyon", interestMusic: "Mizik",
        interestHumor: "Imè", interestTech: "Teknoloji", interestEducation: "Edikasyon",
        devicesTitle: "Aparèy konekte", thisDevice: "Aparèy sa a", removeDeviceBtn: "Retire",
        deviceRemoved: "Aparèy retire", noDevices: "Pa gen aparèy anrejistre.",
        methodGoogle: "Google", methodEmail: "Email", methodPhone: "Telefòn",
        views: "views", nextMilestone: "views ankò pou pwochen pale $0.50 la",
        like: "Renmen", share: "Pataje", linkCopied: "Lyen kopye",
        uploadTitle: "Pibliye yon videyo", uploadDesc: "Deskripsyon", uploadBtn: "Pibliye (apèsi lokal)",
        chooseFile: "Chwazi yon videyo", rateNote: "1 000 views = $0.50 · $0.0005 pou chak view",
        walletTitle: "Pòtfèy", walletPending: "Gains annatant", walletNote: "Peman reyèl ap aktive lè kont machann nan verifye.",
        myVideos: "Videyo mwen yo", noVideos: "Pa gen videyo pibliye toujou.",
        profileTitle: "Pwofil", language: "Lang", adminAccess: "Aksè administratè",
        adminLogin: "Koneksyon administratè", adminPasswordLabel: "Modpas administratè",
        adminDashboard: "Tablodbò", totalUsers: "Itilizatè", totalVideos: "Videyo", totalViews: "Total views",
        totalRevenuePotential: "Revni potansyèl (views × to)", deleteVideo: "Efase", backToSite: "Tounen sou sit la",
        errorRequired: "Ranpli tout chan yo", errorTaken: "Non itilizatè sa a deja pran", errorInvalid: "Enfòmasyon pa kòrèk",
        errorWrongPass: "Modpas pa kòrèk", loading: "Chajman…", videosLabel: "videyo", banned: "Kont sa a sispann.",
        more: "Plis", dashTitle: "Tablodbò kreyatè", statWatchTime: "Tan gade", statRetention: "Retansyon",
        statComments: "Kòmantè", statShares: "Pataj", statFollowers: "Abòne", statRevenue: "Revni estime",
        statRevenueHistory: "Istwa revni", minutes: "min", level: "Nivo", next: "pwochen nivo",
        missionsTitle: "Misyon", missionPost2: "Poste 2 videyo jodi a", missionReachViews: "Rive 500 views total",
        missionGetComments: "Resevwa 5 kòmantè", missionGrowCommunity: "Jwenn 10 abòne",
        missionClaim: "Reklame", missionDone: "Fini", trendingTitle: "Tandans", trendingSubtitle: "Sa k ap boujonnen kounye a",
        topTitle: "Pi gwo kreyatè yo", periodToday: "Jodi a", periodWeek: "Semèn", periodMonth: "Mwa",
        estimateNote: "Klasman estime ak done ki disponib yo.", badgeVerified: "Kreyatè verifye",
        badgeTop: "Top kreyatè", badgeRising: "K ap monte", badgeEarly: "Manm fondatè",
        requestVerifyBtn: "Mande verifikasyon", verifyPending: "Demann annatant", verifySubmitted: "Demann voye",
        analyticsTitle: "Analiz avanse", startRate: "To kòmansman", completionRate: "To fini",
        dropoff: "Kite nan", rewatch: "Regade ankò", trafficSource: "Prensipal sous", atSecond: "s",
        collectionsTitle: "Koleksyon", newCollection: "Nouvo koleksyon", collectionName: "Non koleksyon an",
        addToCollection: "Ajoute nan yon koleksyon", removeFromCollection: "Retire", noCollections: "Pa gen koleksyon toujou.",
        createBtn: "Kreye", aiToolsTitle: "Zouti AI", aiGenerate: "Jenere sijesyon", aiCaption: "Kapsyon sijere",
        aiHashtags: "Hashtag sijere", aiTitle2: "Tit sijere", aiTips: "Konsèy retansyon", aiLoading: "AI ap reflechi…",
        aiError: "Nou pa ka jenere sijesyon kounye a.", useSuggestion: "Itilize",
        dupWarning: "Kontni sa sanble anpil ak yon videyo ki deja egziste. Li ka gen revizyon.",
        flaggedLabel: "Siyale", actionWarn: "Avèti", actionRemoveMonetization: "Retire monetizasyon",
        actionRemoveVideo: "Efase videyo", actionBan: "Sispann kont", moderationQueue: "Fil moderasyon",
        academyTitle: "Akademi kreyatè", lessonComplete: "Make kòm li",
        whyTitle: "Poukisa m ap wè sa a?", whyInterest: "Baze sou videyo ou gade yo", whyLang: "Nan lang ou pi renmen an",
        whyHistory: "Sanble ak istwa resan ou", whyEngagement: "Gwo angajman kounye a", why: "Poukisa?",
        communityTitle: "Kominote", reportContent: "Rapòte kontni sa a", reportUser: "Rapòte kont sa a",
        communityRules: "Règ kominote a", reportSubmitted: "Rapò voye", reportsQueue: "Rapò yo",
        resolveReport: "Make rezoud", streakTitle: "Seri koneksyon", streakDays: "jou youn apre lòt",
        streakKeepGoing: "Retounen demen pou kontinye seri a!", securityTitle: "Sekirite", twoFA: "Otantifikasyon de faktè",
        twoFAOn: "Aktive", twoFAOff: "Dezaktive", liveTitle: "Live", liveDemo: "Demo — pral disponib",
        liveStart: "Kòmanse yon Live", liveNotAvailable: "Live an dirèk mande yon enfrastrikti sèvè ki poko konekte. Sa a se jis yon apèsi entèfas.",
        liveEligible: "Elijib (nivo Lò oswa plis)", liveNotEligible: "Rive nivo Lò pou debloke Live",
        editorTitle: "Editè videyo", editorTrim: "Koupe", editorText: "Ajoute tèks", editorMusic: "Mizik",
        editorFilter: "Filtè", editorSpeed: "Vitès", editorApply: "Aplike", editorDemoNote: "Apèsi entèfas — vrè tretman videyo poko konekte.",
        lightMode: "Mòd klè", darkMode: "Mòd nwa", comment: "Kòmantè", comments: "kòmantè",
        addComment: "Ajoute yon kòmantè…", send: "Voye", follow: "Suiv", unfollow: "W ap suiv", followers: "abòne",
        points: "pwen", close: "Fèmen", cancel: "Anile", save: "Anrejistre", confirm: "Konfime",
        moreHubTitle: "Espas kreyatè", rules1: "Respekte moun — pa gen arasman ni diskou rayisman.",
        rules2: "Pa poste kontni ki kopye san otorizasyon.", rules3: "Kontni ilegal oswa danjere entèdi.",
        rules4: "Fo kont ak angajman atifisyèl pa tolere.",
        storiesTitle: "Story", addStory: "Ajoute yon story", storyPlaceholder: "Ekri yon bagay…",
        noStories: "Pa gen story aktif kounye a.", storyViews: "vizyonaj", storyPosted: "Story pibliye",
        replyToStoryPlaceholder: "Reponn story a…", storyExpires: "Li disparèt nan 24 è",
        notifTitle: "Notifikasyon", noNotifications: "Pa gen notifikasyon pou kounye a.", markAllRead: "Make tout kòm li",
        nfFollow: "kòmanse swiv ou", nfLike: "renmen videyo ou a", nfComment: "kòmante sou videyo ou a",
        nfMention: "mansyone ou nan yon kòmantè", nfMessage: "voye yon mesaj ba ou", nfStoryLike: "renmen story ou a",
        nfStoryReply: "reponn story ou a",
        chatsTitle: "Mesaj", noChats: "Pa gen okenn konvèsasyon toujou. Kòmanse youn soti nan yon pwofil.",
        typeMessage: "Ekri yon mesaj…", chatEmpty: "Di bonjou 👋", messageSent: "Mesaj voye",
        searchTitle: "Chèche", searchPlaceholder: "Itilizatè, videyo, hashtag…", noResults: "Pa gen rezilta.",
        resultUsers: "Kont", resultVideos: "Videyo", resultHashtags: "Hashtag",
        editProfileTitle: "Modifye pwofil", displayNameLabel: "Non ki parèt", bioLabel: "Bio",
        bioPlaceholder: "Pale yon ti kras sou tèt ou…", locationLabel: "Kote ou ye", locationPlaceholder: "Vil, peyi",
        linkLabel: "Lyen (rezo sosyal)", linkPlaceholder: "https://…", coverLabel: "Foto kouvèti",
        saveChanges: "Anrejistre", editProfileBtn: "Modifye pwofil", coverPickHint: "Chwazi yon koulè kouvèti",
        startChat: "Voye yon mesaj", noBio: "Pa gen bio pou kounye a.",
    },
    pt: {
        appName: "Lakou", tagline: "O espaço onde cada visualização conta",
        tabFeed: "A Corrente", tabDiscover: "Descobrir", tabUpload: "Publicar", tabWallet: "Carteira", tabProfile: "Perfil",
        login: "Entrar", signup: "Criar conta", username: "Usuário", password: "Senha",
        logout: "Sair", welcomeBack: "Bem-vindo de volta", joinNow: "Junte-se ao Lakou",
        needAccount: "Ainda não tem conta?", haveAccount: "Já tem conta?",
        continueGoogle: "Continuar com Google", continueEmail: "Continuar com Email", continuePhone: "Continuar com telefone",
        orDivider: "ou", phoneNumber: "Número de telefone", phonePlaceholder: "+55 00 00000-0000",
        sendCode: "Enviar código", resendCode: "Reenviar código", verificationCode: "Código de verificação",
        verifyCode: "Verificar", wrongCode: "Código incorreto", codeSentDemo: "Código de demonstração enviado: ",
        demoModeGoogle: "Modo demo — simula o Google sem autenticação real. O Lakou nunca recebe sua senha do Gmail.",
        demoModeSms: "Modo demo — nenhum SMS real é enviado.",
        forgotPasswordLink: "Esqueceu a senha?", recoveryTitle: "Recuperação de conta",
        recoveryDesc: "Digite seu usuário para receber um código de verificação.",
        recoveryUsernameLabel: "Usuário", recoverySendCode: "Enviar código",
        newPasswordLabel: "Nova senha", resetPasswordBtn: "Redefinir senha",
        passwordResetSuccess: "Senha redefinida com sucesso", userNotFound: "Nenhuma conta com esse nome de usuário",
        backBtn: "Voltar", useAnotherAccount: "Usar outra conta", chooseGoogleAccount: "Escolha uma conta",
        onboardingTitle: "Bem-vindo ao Lakou", onboardingSubtitle: "Escolha seus interesses para preparar seu feed",
        interestsPick: "Interesses", continueBtn: "Continuar", skipBtn: "Pular",
        interestSport: "Esportes", interestMotivation: "Motivação", interestMusic: "Música",
        interestHumor: "Humor", interestTech: "Tecnologia", interestEducation: "Educação",
        devicesTitle: "Dispositivos conectados", thisDevice: "Este dispositivo", removeDeviceBtn: "Remover",
        deviceRemoved: "Dispositivo removido", noDevices: "Nenhum dispositivo registrado.",
        methodGoogle: "Google", methodEmail: "Email", methodPhone: "Telefone",
        views: "visualizações", nextMilestone: "visualizações até o próximo marco de $0,50",
        like: "Curtir", share: "Compartilhar", linkCopied: "Link copiado",
        uploadTitle: "Publicar um vídeo", uploadDesc: "Descrição", uploadBtn: "Publicar (pré-visualização local)",
        chooseFile: "Escolha um vídeo", rateNote: "1.000 visualizações = $0,50 · $0,0005 por visualização",
        walletTitle: "Carteira", walletPending: "Ganhos pendentes", walletNote: "Os pagamentos reais serão ativados quando a conta comercial for verificada.",
        myVideos: "Meus vídeos", noVideos: "Nenhum vídeo publicado ainda.",
        profileTitle: "Perfil", language: "Idioma", adminAccess: "Acesso de administrador",
        adminLogin: "Login do administrador", adminPasswordLabel: "Senha de administrador",
        adminDashboard: "Painel", totalUsers: "Usuários", totalVideos: "Vídeos", totalViews: "Visualizações totais",
        totalRevenuePotential: "Receita potencial (visualizações × taxa)", deleteVideo: "Excluir", backToSite: "Voltar ao site",
        errorRequired: "Preencha todos os campos", errorTaken: "Esse nome de usuário já existe", errorInvalid: "Credenciais inválidas",
        errorWrongPass: "Senha incorreta", loading: "Carregando…", videosLabel: "vídeos", banned: "Esta conta está suspensa.",
        more: "Mais", dashTitle: "Painel do criador", statWatchTime: "Tempo assistido", statRetention: "Retenção",
        statComments: "Comentários", statShares: "Compartilhamentos", statFollowers: "Seguidores", statRevenue: "Receita estimada",
        statRevenueHistory: "Histórico de ganhos", minutes: "min", level: "Nível", next: "próximo nível",
        missionsTitle: "Missões", missionPost2: "Publicar 2 vídeos hoje", missionReachViews: "Atingir 500 visualizações acumuladas",
        missionGetComments: "Receber 5 comentários", missionGrowCommunity: "Conseguir 10 seguidores",
        missionClaim: "Resgatar", missionDone: "Concluída", trendingTitle: "Tendências", trendingSubtitle: "O que está bombando agora",
        topTitle: "Melhores criadores", periodToday: "Hoje", periodWeek: "Semana", periodMonth: "Mês",
        estimateNote: "Ranking estimado a partir dos dados disponíveis.", badgeVerified: "Criador verificado",
        badgeTop: "Top criador", badgeRising: "Em ascensão", badgeEarly: "Membro fundador",
        requestVerifyBtn: "Solicitar verificação", verifyPending: "Solicitação pendente", verifySubmitted: "Solicitação enviada",
        analyticsTitle: "Análise avançada", startRate: "Taxa de início", completionRate: "Taxa de conclusão",
        dropoff: "Abandono em", rewatch: "Revisualizações", trafficSource: "Principal fonte", atSecond: "s",
        collectionsTitle: "Coleções", newCollection: "Nova coleção", collectionName: "Nome da coleção",
        addToCollection: "Adicionar a uma coleção", removeFromCollection: "Remover", noCollections: "Nenhuma coleção ainda.",
        createBtn: "Criar", aiToolsTitle: "Ferramentas de IA", aiGenerate: "Gerar sugestões", aiCaption: "Legenda sugerida",
        aiHashtags: "Hashtags sugeridas", aiTitle2: "Título sugerido", aiTips: "Dicas de retenção", aiLoading: "A IA está pensando…",
        aiError: "Não foi possível gerar sugestões agora.", useSuggestion: "Usar",
        dupWarning: "Esse conteúdo se parece muito com um vídeo existente. Pode ser revisado.",
        flaggedLabel: "Sinalizado", actionWarn: "Avisar", actionRemoveMonetization: "Remover monetização",
        actionRemoveVideo: "Excluir vídeo", actionBan: "Suspender conta", moderationQueue: "Fila de moderação",
        academyTitle: "Academia do criador", lessonComplete: "Marcar como lido",
        whyTitle: "Por que estou vendo isso?", whyInterest: "Baseado nos vídeos que você assiste", whyLang: "No seu idioma preferido",
        whyHistory: "Parecido com seu histórico recente", whyEngagement: "Alto engajamento agora", why: "Por quê?",
        communityTitle: "Comunidade", reportContent: "Denunciar este conteúdo", reportUser: "Denunciar esta conta",
        communityRules: "Regras da comunidade", reportSubmitted: "Denúncia enviada", reportsQueue: "Denúncias",
        resolveReport: "Marcar como resolvido", streakTitle: "Sequência de login", streakDays: "dias seguidos",
        streakKeepGoing: "Volte amanhã para manter sua sequência!", securityTitle: "Segurança", twoFA: "Autenticação de dois fatores",
        twoFAOn: "Ativada", twoFAOff: "Desativada", liveTitle: "Live", liveDemo: "Demo — em breve",
        liveStart: "Iniciar um Live", liveNotAvailable: "A transmissão ao vivo precisa de infraestrutura de servidor que ainda não está conectada. Isto é apenas uma prévia da interface.",
        liveEligible: "Elegível (nível Ouro ou superior)", liveNotEligible: "Alcance o nível Ouro para desbloquear o Live",
        editorTitle: "Editor de vídeo", editorTrim: "Cortar", editorText: "Adicionar texto", editorMusic: "Música",
        editorFilter: "Filtro", editorSpeed: "Velocidade", editorApply: "Aplicar", editorDemoNote: "Prévia da interface — o processamento real ainda não está conectado.",
        lightMode: "Modo claro", darkMode: "Modo escuro", comment: "Comentário", comments: "comentários",
        addComment: "Adicione um comentário…", send: "Enviar", follow: "Seguir", unfollow: "Seguindo", followers: "seguidores",
        points: "pontos", close: "Fechar", cancel: "Cancelar", save: "Salvar", confirm: "Confirmar",
        moreHubTitle: "Espaço do criador", rules1: "Seja respeitoso — nada de assédio ou discurso de ódio.",
        rules2: "Não publique conteúdo copiado sem permissão.", rules3: "Conteúdo ilegal ou perigoso não é permitido.",
        rules4: "Contas falsas e engajamento artificial não são tolerados.",
        storiesTitle: "Stories", addStory: "Adicionar um story", storyPlaceholder: "Escreva algo…",
        noStories: "Nenhum story ativo no momento.", storyViews: "visualizações", storyPosted: "Story publicado",
        replyToStoryPlaceholder: "Responder ao story…", storyExpires: "Desaparece em 24h",
        notifTitle: "Notificações", noNotifications: "Nenhuma notificação por enquanto.", markAllRead: "Marcar tudo como lido",
        nfFollow: "começou a te seguir", nfLike: "curtiu seu vídeo", nfComment: "comentou no seu vídeo",
        nfMention: "te mencionou em um comentário", nfMessage: "te enviou uma mensagem", nfStoryLike: "curtiu seu story",
        nfStoryReply: "respondeu ao seu story",
        chatsTitle: "Mensagens", noChats: "Ainda não há conversas. Comece uma a partir de um perfil.",
        typeMessage: "Escreva uma mensagem…", chatEmpty: "Diga olá 👋", messageSent: "Mensagem enviada",
        searchTitle: "Buscar", searchPlaceholder: "Usuários, vídeos, hashtags…", noResults: "Nenhum resultado.",
        resultUsers: "Contas", resultVideos: "Vídeos", resultHashtags: "Hashtags",
        editProfileTitle: "Editar perfil", displayNameLabel: "Nome exibido", bioLabel: "Bio",
        bioPlaceholder: "Fale um pouco sobre você…", locationLabel: "Localização", locationPlaceholder: "Cidade, país",
        linkLabel: "Link (rede social)", linkPlaceholder: "https://…", coverLabel: "Foto de capa",
        saveChanges: "Salvar", editProfileBtn: "Editar perfil", coverPickHint: "Escolha uma cor de capa",
        startChat: "Enviar mensagem", noBio: "Sem biografia por enquanto.",
    },
};
const ACADEMY_LESSONS = {
    fr: [
        { id: "l1", title: "Comment marche l'algorithme", body: "Le fil met en avant les vidéos qui gardent l'attention jusqu'au bout et qui reçoivent des réactions rapidement après la publication." },
        { id: "l2", title: "Faire un bon crochet", body: "Les trois premières secondes décident si la personne reste. Montre tout de suite ce qu'il y a d'intéressant, sans introduction longue." },
        { id: "l3", title: "Améliorer la rétention", body: "Coupe les silences, varie le rythme visuel, et termine sur une idée qui donne envie de revoir la vidéo." },
        { id: "l4", title: "Faire grandir sa communauté", body: "Réponds aux commentaires, publie régulièrement, et reste cohérent sur le sujet qui a fait venir tes premiers abonnés." },
    ],
    en: [
        { id: "l1", title: "How the algorithm works", body: "The feed favors videos that hold attention to the end and get reactions quickly after posting." },
        { id: "l2", title: "Making a strong hook", body: "The first three seconds decide if someone stays. Show the interesting part immediately, skip the long intro." },
        { id: "l3", title: "Improving retention", body: "Cut dead air, vary the visual pace, and end on an idea that makes people want to rewatch." },
        { id: "l4", title: "Growing your community", body: "Reply to comments, post consistently, and stay focused on the topic that brought your first followers." },
    ],
    es: [
        { id: "l1", title: "Cómo funciona el algoritmo", body: "El feed favorece los videos que mantienen la atención hasta el final y reciben reacciones rápido después de publicarse." },
        { id: "l2", title: "Crear un buen gancho", body: "Los primeros tres segundos deciden si alguien se queda. Muestra lo interesante de inmediato, sin intro larga." },
        { id: "l3", title: "Mejorar la retención", body: "Corta los silencios, varía el ritmo visual y termina con una idea que dé ganas de volver a verlo." },
        { id: "l4", title: "Hacer crecer tu comunidad", body: "Responde comentarios, publica con regularidad y mantente enfocado en el tema que atrajo a tus primeros seguidores." },
    ],
    ht: [
        { id: "l1", title: "Kijan algoritm nan mache", body: "Fil la mete devan videyo ki kenbe atansyon jiska fen ak ki resevwa reyaksyon rapid apre yo pibliye." },
        { id: "l2", title: "Fè yon bon hook", body: "Twa premye segond yo deside si moun nan rete. Montre pati enteresan an touswit, san yon long entwodiksyon." },
        { id: "l3", title: "Amelyore retansyon", body: "Koupe silans, chanje rit vizyèl la, epi fini ak yon lide ki bay anvi gade videyo a ankò." },
        { id: "l4", title: "Fè kominote w grandi", body: "Reponn kòmantè, pibliye regilyèman, epi rete konsistan sou sijè ki te fè premye abòne w yo vini." },
    ],
    pt: [
        { id: "l1", title: "Como funciona o algoritmo", body: "O feed favorece vídeos que prendem a atenção até o fim e recebem reações rápido após a publicação." },
        { id: "l2", title: "Criar um bom gancho", body: "Os três primeiros segundos decidem se a pessoa fica. Mostre a parte interessante de imediato, sem introdução longa." },
        { id: "l3", title: "Melhorar a retenção", body: "Corte os silêncios, varie o ritmo visual e termine com uma ideia que dê vontade de rever o vídeo." },
        { id: "l4", title: "Fazer sua comunidade crescer", body: "Responda comentários, publique com regularidade e mantenha o foco no tema que trouxe seus primeiros seguidores." },
    ],
};
const seedVideos = () => {
    const now = Date.now();
    return [
        { id: "seed-1", owner: "Anna", desc: "Motivasyon chak jou pou kòmanse ak enèji.", views: 1200, likes: 84, shares: 22, commentsArr: [], uploadedAt: now - 1000 * 60 * 60 * 6, hue: `#17141F`, flagged: false, monetizationDisabled: false, tags: ["motivation"] },
        { id: "seed-2", owner: "Koukou", desc: "Ti jan pou reyisi san w pa gaspiye tan.", views: 430, likes: 12, shares: 4, commentsArr: [], uploadedAt: now - 1000 * 60 * 60 * 30, hue: `#1E1420`, flagged: false, monetizationDisabled: false, tags: ["tips"] },
        { id: "seed-3", owner: "LuxMind", desc: "Sere sou rèv — episòd 1.", views: 3000, likes: 512, shares: 140, commentsArr: [], uploadedAt: now - 1000 * 60 * 60 * 2, hue: `#13141F`, flagged: false, monetizationDisabled: false, tags: ["story"] },
    ];
};
function fmtMoney(v) { return "$" + v.toFixed(4).replace(/0+$/, "").replace(/\.$/, ".00"); }
function fmtMoney2(v) { return "$" + v.toFixed(2); }
// les couleurs des anciennes versions, déjà enregistrées, passent au violet
const OLD_COLORS = { "#FFB627": "#8B2CF0", "#FFD978": "#C4A1FF", "#FF6480": "#E0249A", "#1D46C9": "#6D16D9", "#171B3F": "#0D0918", "#17C3B2": "#8B2CF0", "#FF7B54": "#E0249A", "#4B1FB8": "#17141F", "#7A1FA2": "#1E1420", "#3B12A8": "#13141F", "#6A1B9A": "#1B1220", "#0E5A4E": "#17141F", "#8A3B12": "#1E1420", "#1D3A9E": "#13141F", "#6B2560": "#1B1220", "#0D0918": "#0B0A0F" };
const recolor = (text) => text.replace(/#[0-9a-f]{6}/gi, (c) => OLD_COLORS[c.toUpperCase()] || c);
async function storageGet(key, shared) {
    try {
        const r = await window.storage.get(key, shared);
        return r ? JSON.parse(recolor(r.value)) : null;
    }
    catch (e) {
        return null;
    }
}
async function storageSet(key, value, shared) {
    try {
        await window.storage.set(key, JSON.stringify(value), shared);
    }
    catch (e) {
        console.error("storage set failed", e);
    }
}
async function callClaude(_prompt) {
    // AI integration is disabled until requests can be routed through a secure
    // server endpoint that keeps provider credentials out of the browser.
    throw new Error("AI backend is not configured");
}
function generateCode() { return String(Math.floor(100000 + Math.random() * 900000)); }
function guessDevice() {
    const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
    let browser = "Navigateur";
    if (/Edg/.test(ua))
        browser = "Edge";
    else if (/Chrome/.test(ua))
        browser = "Chrome";
    else if (/Safari/.test(ua))
        browser = "Safari";
    else if (/Firefox/.test(ua))
        browser = "Firefox";
    let os = "Aparèy";
    if (/Windows/.test(ua))
        os = "Windows";
    else if (/Mac/.test(ua))
        os = "Mac";
    else if (/Android/.test(ua))
        os = "Android";
    else if (/iPhone|iPad/.test(ua))
        os = "iOS";
    else if (/Linux/.test(ua))
        os = "Linux";
    return `${browser} · ${os}`;
}
const DEMO_GOOGLE_ACCOUNTS = [
    { name: "Nadège Joseph", email: "nadege.joseph@gmail.com" },
    { name: "Jean Pierre", email: "jean.pierre@gmail.com" },
];
const INTEREST_KEYS = ["sport", "motivation", "music", "humor", "tech", "education"];
function interestLabel(t, key) {
    return { sport: t.interestSport, motivation: t.interestMotivation, music: t.interestMusic, humor: t.interestHumor, tech: t.interestTech, education: t.interestEducation }[key];
}
function similarity(a, b) {
    const na = (a || "").toLowerCase().trim();
    const nb = (b || "").toLowerCase().trim();
    if (!na || !nb)
        return 0;
    if (na === nb)
        return 1;
    const wa = new Set(na.split(/\s+/).filter((w) => w.length > 2));
    const wb = new Set(nb.split(/\s+/).filter((w) => w.length > 2));
    if (wa.size === 0 || wb.size === 0)
        return 0;
    let common = 0;
    wa.forEach((w) => { if (wb.has(w))
        common++; });
    return common / Math.min(wa.size, wb.size);
}
function LakouLogo({ theme, settings, size = 42, showName = true }) {
    const symbol = settings?.logoSymbol || "L";
    const name = settings?.appName || "Lakou";
    return _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 9 }, children: [_jsx("div", { style: { width: size, height: size, borderRadius: Math.round(size * .28), background: `${settings?.primaryColor || theme.teal}`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: size * .42, boxShadow: `0 8px 22px ${(settings?.primaryColor || theme.teal)}33` }, children: symbol }), showName && _jsx("span", { className: "lk-display", style: { fontWeight: 800, fontSize: size * .52 }, children: name })] });
}
// Logo choisi : lecture + trait courbe sur fond violet vers rose
function LogoMark({ size = 96 }) {
    return (_jsxs("svg", { width: size, height: size, viewBox: "0 0 100 100", role: "img", "aria-label": "Logo Lakou", children: [_jsx("defs", { children: _jsxs("linearGradient", { id: "lk-logo", x1: "0", y1: "1", x2: "1", y2: "0", children: [_jsx("stop", { offset: "0", stopColor: "#3B12E0" }), _jsx("stop", { offset: ".5", stopColor: "#8E12D8" }), _jsx("stop", { offset: "1", stopColor: "#FF1464" })] }) }), _jsx("rect", { width: "100", height: "100", rx: "23", fill: "url(#lk-logo)" }), _jsx("path", { d: "M31 30q0-9 8-5l27 17q7 4 0 9L39 67q-8 4-8-5z", fill: "#fff" }), _jsx("path", { d: "M74 32C95 43 88 62 66 72 47 81 25 84 10 83c18-3 36-8 50-15C80 58 87 45 74 32z", fill: "#fff" })] }));
}
function Splash() {
    return (_jsxs("div", { style: { background: DARK.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 22 }, children: [_jsx("style", { children: `
        
        .lk-letter{display:inline-block;opacity:0;animation:lkletter 3.2s ease infinite both}
        @keyframes lkletter{0%{opacity:0;transform:translateY(18px)}12%,62%{opacity:1;transform:translateY(0)}74%,100%{opacity:0;transform:translateY(-18px)}}
        .lk-dance{animation:lkdance 1.6s ease-in-out infinite;transform-origin:50% 90%;filter:drop-shadow(0 12px 28px rgba(139,44,240,.55))}
        @keyframes lkdance{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-9px) rotate(-5deg)}50%{transform:translateY(0) rotate(0) scale(1.04,.97)}75%{transform:translateY(-9px) rotate(5deg)}}
        .lk-frame{position:relative;padding:3px;border-radius:20px;background:linear-gradient(115deg,#3B12E0,#8E12D8,#FF1464,#8E12D8,#3B12E0);background-size:250% 100%;animation:lkframe 3s linear infinite}
        @keyframes lkframe{to{background-position:-250% 0}}
        @media (prefers-reduced-motion: reduce){.lk-letter{animation:none;opacity:1}.lk-dance,.lk-frame{animation:none}}
      ` }), _jsx("div", { className: "lk-dance", children: _jsx(LogoMark, { size: 120 }) }), _jsx("div", { className: "lk-frame", children: _jsx("div", { "aria-label": "Lakou", style: { borderRadius: 17, background: DARK.bg, padding: "14px 24px 14px 30px", color: "#fff", fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", fontSize: 40, fontWeight: 800, letterSpacing: 6 }, children: "LAKOU".split("").map((letter, i) => _jsx("span", { "aria-hidden": "true", className: "lk-letter", style: { animationDelay: i * 0.18 + "s", textShadow: "0 0 18px rgba(139,44,240,.9)" }, children: letter }, i)) }) })] }));
}
export default function Lakou() {
    const [lang, setLang] = useState("fr");
    const t = T[lang];
    const [themeMode, setThemeMode] = useState("dark");
    const theme = themeMode === "dark" ? DARK : LIGHT;
    const [ready, setReady] = useState(false);
    const [videos, setVideos] = useState([]);
    const [users, setUsers] = useState({});
    const [userOrder, setUserOrder] = useState([]);
    const [collections, setCollections] = useState({});
    const [reports, setReports] = useState([]);
    const [academyProgress, setAcademyProgress] = useState({});
    const [currentUser, setCurrentUser] = useState(null);
    const [view, setView] = useState(recoveryToken ? "reset" : "feed");
    const [authMode, setAuthMode] = useState("login");
    const [authForm, setAuthForm] = useState({ email: "", username: "", password: "" });
    const [authError, setAuthError] = useState("");
    const [onboardingUser, setOnboardingUser] = useState(null);
    const [pendingPhone, setPendingPhone] = useState("");
    const [pendingPhoneCode, setPendingPhoneCode] = useState(null);
    const [pendingRecoveryUser, setPendingRecoveryUser] = useState("");
    const [pendingRecoveryCode, setPendingRecoveryCode] = useState(null);
    const [adminPass, setAdminPass] = useState("");
    const [adminError, setAdminError] = useState("");
    const [toastMsg, setToastMsg] = useState("");
    const toastTimer = useRef(null);
    const [stories, setStories] = useState([]);
    const [chats, setChats] = useState({});
    const [notifications, setNotifications] = useState({});
    const [showEditProfile, setShowEditProfile] = useState(false);
    const [storyViewerOwner, setStoryViewerOwner] = useState(null);
    const [showStoryComposer, setShowStoryComposer] = useState(false);
    const [chatWith, setChatWith] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [wallets, setWallets] = useState({});
    const [withdrawals, setWithdrawals] = useState([]);
    const [platformSettings, setPlatformSettings] = useState({ appName: "Lakou", logoSymbol: "L", primaryColor: DARK.teal, accentColor: DARK.sunset, communityRules: "", ads: "" });
    const [profileTab, setProfileTab] = useState("videos");
    useEffect(() => {
        if (typeof document === "undefined")
            return;
        document.title = platformSettings.appName || "Lakou";
        let icon = document.querySelector("link[data-lakou-favicon]");
        if (!icon) {
            icon = document.createElement("link");
            icon.rel = "icon";
            icon.dataset.lakouFavicon = "true";
            document.head.appendChild(icon);
        }
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${platformSettings.primaryColor || DARK.teal}"/><text x="32" y="43" text-anchor="middle" font-family="Arial" font-weight="900" font-size="34" fill="white">${platformSettings.logoSymbol || "L"}</text></svg>`;
        icon.href = "data:image/svg+xml," + encodeURIComponent(svg);
    }, [platformSettings]);
    const [profileOwner, setProfileOwner] = useState(null);
    // historique des pages, pour que la flèche revienne à la page précédente
    const history = useRef([]);
    const lastPage = useRef({ view: "feed", profileOwner: null });
    const goingBack = useRef(false);
    useEffect(() => {
        const before = lastPage.current;
        lastPage.current = { view, profileOwner };
        if (goingBack.current) {
            goingBack.current = false;
            return;
        }
        if (before.view !== view || before.profileOwner !== profileOwner)
            history.current = [...history.current.slice(-30), before];
    }, [view, profileOwner]);
    function goBack() {
        let page = history.current.pop();
        // après connexion, on ne repasse pas par les écrans de connexion ou de publication
        while (page && (["onboarding", "publish", "upload"].includes(page.view) || (currentUser && page.view === "auth") || (page.view === view && page.profileOwner === profileOwner)))
            page = history.current.pop();
        const target = page || { view: "feed", profileOwner: null };
        goingBack.current = target.view !== view || target.profileOwner !== profileOwner;
        setProfileOwner(target.profileOwner);
        setView(target.view);
    }
    const [connectionsTab, setConnectionsTab] = useState("followers");
    const showToast = useCallback((msg) => {
        setToastMsg(msg);
        clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(() => setToastMsg(""), 2200);
    }, []);
    const [splashDone, setSplashDone] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [feedRank, setFeedRank] = useState(null); // classement venu du serveur : [{ id, reason }]
    const feedSeed = useRef(0);
    async function reloadData() {
        feedSeed.current = Date.now() % 100000; // nouveau tirage à chaque actualisation
        if (sbOnline) {
            try {
                await syncFromServer();
            }
            catch (e) {
                showToast(e.message);
            }
            return;
        }
        const v = await storageGet("lakou:videos", true);
        if (v)
            setVideos(v.map((x) => ({ commentsArr: [], shares: 0, tags: [], ...x })));
        const u = await storageGet("lakou:users", true);
        if (u)
            setUsers(u);
    }
    useEffect(() => {
        const min = setTimeout(() => setSplashDone(true), 3200); // le temps de voir l'animation
        // Stockage trop lent : on ouvre avec les vidéos d'exemple, sans rien écraser.
        const max = setTimeout(() => setReady((done) => { if (!done)
            setVideos((v) => (v.length ? v : seedVideos())); return true; }), 6000);
        return () => { clearTimeout(min); clearTimeout(max); };
    }, []);
    useEffect(() => {
        (async () => {
            let v = await storageGet("lakou:videos", true);
            if (!v) {
                v = seedVideos();
                await storageSet("lakou:videos", v, true);
            }
            v = v.map((x) => ({ commentsArr: [], shares: 0, uploadedAt: Date.now(), flagged: false, monetizationDisabled: false, tags: [], ...x }));
            let u = await storageGet("lakou:users", true);
            if (!u) {
                u = {};
                await storageSet("lakou:users", u, true);
            }
            let order = await storageGet("lakou:userOrder", true);
            if (!order) {
                order = Object.keys(u);
                await storageSet("lakou:userOrder", order, true);
            }
            let c = await storageGet("lakou:collections", true);
            if (!c) {
                c = {};
                await storageSet("lakou:collections", c, true);
            }
            let r = await storageGet("lakou:reports", true);
            if (!r) {
                r = [];
                await storageSet("lakou:reports", r, true);
            }
            let a = await storageGet("lakou:academy", true);
            if (!a) {
                a = {};
                await storageSet("lakou:academy", a, true);
            }
            let st = await storageGet("lakou:stories", true);
            if (!st) {
                st = [];
                await storageSet("lakou:stories", st, true);
            }
            st = st.filter((s) => s.expiresAt > Date.now());
            let ch = await storageGet("lakou:chats", true);
            if (!ch) {
                ch = {};
                await storageSet("lakou:chats", ch, true);
            }
            let nt = await storageGet("lakou:notifications", true);
            if (!nt) {
                nt = {};
                await storageSet("lakou:notifications", nt, true);
            }
            setVideos(v);
            setUsers(u);
            setUserOrder(order);
            setCollections(c);
            setReports(r);
            setAcademyProgress(a);
            setStories(st);
            setChats(ch);
            setNotifications(nt);
            setReady(true);
        })();
    }, []);
    const persistVideos = useCallback(async (next) => { setVideos(next); await storageSet("lakou:videos", next, true); }, []);
    const persistUsers = useCallback(async (next) => { setUsers(next); await storageSet("lakou:users", next, true); }, []);
    const persistCollections = useCallback(async (next) => { setCollections(next); await storageSet("lakou:collections", next, true); }, []);
    const persistReports = useCallback(async (next) => { setReports(next); await storageSet("lakou:reports", next, true); }, []);
    const persistAcademy = useCallback(async (next) => { setAcademyProgress(next); await storageSet("lakou:academy", next, true); }, []);
    const persistStories = useCallback(async (next) => { setStories(next); await storageSet("lakou:stories", next, true); }, []);
    const persistChats = useCallback(async (next) => { setChats(next); await storageSet("lakou:chats", next, true); }, []);
    const persistNotifications = useCallback(async (next) => { setNotifications(next); await storageSet("lakou:notifications", next, true); }, []);
    const persistWallets = useCallback(async (next) => { setWallets(next); await storageSet("lakou:wallets", next, true); }, []);
    const persistWithdrawals = useCallback(async (next) => { setWithdrawals(next); await storageSet("lakou:withdrawals", next, true); }, []);
    const persistPlatformSettings = useCallback(async (next) => { setPlatformSettings(next); await storageSet("lakou:platformSettings", next, true); }, []);
    async function changeUsername(raw) {
        const name = String(raw || "").trim().toLowerCase();
        try {
            await sbFetch("/rest/v1/rpc/change_username", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ p_name: name }) });
            const { names } = await syncFromServer();
            const me = names[sbSession.user.id];
            if (me)
                setCurrentUser(me);
            showToast("Nom d'utilisateur changé ✓");
            return true;
        }
        catch (e) {
            showToast(e.message);
            return false;
        }
    }
    const hues = ["#17141F", "#1E1420", "#13141F", "#1B1220"];
    async function syncFromServer() {
        const [profiles, clips, likes, comments, follows] = await Promise.all([
            sbFetch("/rest/v1/profiles?select=id,username,display_name,bio,created_at,avatar_url,cover,location,link"),
            sbFetch("/rest/v1/clips_feed?select=*&order=created_at.desc&limit=60"),
            sbFetch("/rest/v1/likes?select=user_id,clip_id"),
            sbFetch("/rest/v1/comments?select=user_id,clip_id,body,created_at&order=created_at.asc"),
            sbFetch("/rest/v1/follows?select=follower_id,following_id"),
        ]);
        const names = {};
        profiles.forEach((p) => { names[p.id] = p.username; sbIdOf[p.username] = p.id; });
        const nextUsers = {};
        profiles.forEach((p) => { nextUsers[p.username] = { displayName: p.display_name || p.username, bio: p.bio || "", avatar: p.avatar_url || "", cover: p.cover || undefined, location: p.location || "", link: p.link || "", followers: [], following: [], joinedAt: Date.parse(p.created_at), verified: false, banned: false, interests: [] }; });
        follows.forEach((f) => { const a = names[f.follower_id], b = names[f.following_id]; if (nextUsers[a] && nextUsers[b]) {
            nextUsers[a].following.push(b);
            nextUsers[b].followers.push(a);
        } });
        const nextVideos = clips.map((c, i) => ({
            id: c.id, owner: c.username, desc: c.description, hue: hues[i % hues.length], tags: [], shares: Number(c.share_count || 0),
            src: `${SB_URL}/storage/v1/object/public/videos/${c.path}`, views: c.views, soundName: c.sound_name,
            likes: Number(c.like_count), likedBy: likes.filter((l) => l.clip_id === c.id).map((l) => names[l.user_id]).filter(Boolean),
            commentsArr: comments.filter((m) => m.clip_id === c.id).map((m) => ({ author: names[m.user_id] || "?", text: m.body, ts: Date.parse(m.created_at) })),
        }));
        if (sbSession) {
            try {
                const mine = await sbFetch(`/rest/v1/clip_shares?select=clip_id&user_id=eq.${sbSession.user.id}`);
                mySharedRef.current = new Set(mine.map((x) => x.clip_id));
            }
            catch (e) { }
        }
        setUsers(nextUsers);
        setUserOrder(Object.keys(nextUsers));
        setVideos(nextVideos);
        try {
            const rank = await sbFetch("/rest/v1/rpc/get_feed", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ p_limit: 50, p_offset: 0, p_seed: feedSeed.current }) });
            setFeedRank(Array.isArray(rank) ? rank.map((r) => ({ id: r.id, reason: r.reason })) : null);
        }
        catch (e) {
            setFeedRank(null);
        } // sans classement, on garde l'ordre normal
        return { names };
    }
    // au démarrage : retrouver la session, puis charger les données du serveur
    useEffect(() => {
        if (!ready)
            return;
        (async () => {
            try {
                if (oauthTokens) {
                    const me = await fetch(SB_URL + "/auth/v1/user", { headers: { apikey: SB_KEY, Authorization: "Bearer " + oauthTokens.access_token } }).then((r) => r.json());
                    if (me?.id)
                        sbSave({ ...oauthTokens, user: me });
                    oauthTokens = null;
                }
                if (!(await sbCheck())) {
                    showToast("Mode test hors ligne : rien n'est enregistré sur le serveur.");
                    return;
                }
                if (sbSession && sbSession.expires_at && sbSession.expires_at * 1000 < Date.now() + 60000)
                    await sbRefresh();
                const { names } = await syncFromServer();
                if (sbSession && names[sbSession.user.id]) {
                    setCurrentUser(names[sbSession.user.id]);
                    setView("feed");
                }
            }
            catch (e) {
                showToast(e.message);
            }
        })();
    }, [ready]);
    // déconnexion : on oublie la session
    useEffect(() => { if (ready && !currentUser && sbSession)
        sbSave(null); }, [currentUser]);
    function todayKey() { return new Date().toDateString(); }
    function pushNotification(username, notif) {
        if (!username || !users[username])
            return;
        setNotifications((prev) => {
            const list = prev[username] || [];
            const entry = { id: "n-" + Date.now() + "-" + Math.floor(Math.random() * 1000), read: false, ts: Date.now(), ...notif };
            const next = { ...prev, [username]: [entry, ...list].slice(0, 60) };
            storageSet("lakou:notifications", next, true);
            return next;
        });
    }
    function markAllNotifsRead() {
        if (!currentUser)
            return;
        setNotifications((prev) => {
            const next = { ...prev, [currentUser]: (prev[currentUser] || []).map((n) => ({ ...n, read: true })) };
            storageSet("lakou:notifications", next, true);
            return next;
        });
    }
    function postStory(text) {
        if (!currentUser || !text.trim())
            return;
        const colors = [
            `${theme.teal}`,
            `${theme.sunset}`,
            `${theme.gold}`,
            `#1B1220`,
        ];
        const now = Date.now();
        const item = {
            id: "s-" + now, owner: currentUser, text: text.slice(0, 200),
            color: colors[Math.floor(Math.random() * colors.length)],
            createdAt: now, expiresAt: now + 24 * 60 * 60 * 1000, views: [], likes: [], replies: [],
        };
        const next = [item, ...stories.filter((s) => s.expiresAt > now)];
        persistStories(next);
        showToast(t.storyPosted);
        setShowStoryComposer(false);
    }
    function viewStory(id) {
        if (!currentUser)
            return;
        setStories((prev) => {
            const next = prev.map((s) => (s.id === id && !s.views.includes(currentUser) ? { ...s, views: [...s.views, currentUser] } : s));
            storageSet("lakou:stories", next, true);
            return next;
        });
    }
    function likeStory(id) {
        if (!currentUser) {
            setView("auth");
            return;
        }
        const st = stories.find((s) => s.id === id);
        const alreadyLiked = st ? st.likes.includes(currentUser) : false;
        setStories((prev) => {
            const next = prev.map((s) => (s.id === id ? { ...s, likes: alreadyLiked ? s.likes.filter((x) => x !== currentUser) : [...s.likes, currentUser] } : s));
            storageSet("lakou:stories", next, true);
            return next;
        });
        if (st && !alreadyLiked && st.owner !== currentUser)
            pushNotification(st.owner, { type: "storyLike", from: currentUser });
    }
    function replyStory(id, text) {
        if (!currentUser || !text.trim())
            return;
        const st = stories.find((s) => s.id === id);
        setStories((prev) => {
            const next = prev.map((s) => (s.id === id ? { ...s, replies: [...s.replies, { author: currentUser, text: text.slice(0, 300), ts: Date.now() }] } : s));
            storageSet("lakou:stories", next, true);
            return next;
        });
        if (st && st.owner !== currentUser)
            pushNotification(st.owner, { type: "storyReply", from: currentUser, text });
        showToast(t.messageSent);
    }
    function chatIdFor(a, b) { return [a, b].sort().join("|"); }
    function sendMessage(toUser, text) {
        if (!currentUser || !toUser || !text.trim())
            return;
        const id = chatIdFor(currentUser, toUser);
        const msg = { from: currentUser, to: toUser, text: text.slice(0, 500), ts: Date.now() };
        setChats((prev) => {
            const next = { ...prev, [id]: [...(prev[id] || []), msg] };
            storageSet("lakou:chats", next, true);
            return next;
        });
        pushNotification(toUser, { type: "message", from: currentUser, text: text.slice(0, 80) });
    }
    async function updateProfile(fields) {
        if (!currentUser)
            return;
        const next = { ...fields };
        try {
            if (sbSession) {
                showToast("Enregistrement…");
                if (String(next.avatar || "").startsWith("data:"))
                    next.avatar = await sbUploadImage(await shrinkImage(next.avatar, 512), "avatar.jpg");
                if (String(next.cover || "").startsWith("data:"))
                    next.cover = await sbUploadImage(await shrinkImage(next.cover, 1080), "cover.jpg");
            }
        }
        catch (e) {
            showToast(e.message);
            return;
        }
        persistUsers({ ...users, [currentUser]: { ...users[currentUser], ...next } });
        if (sbSession)
            sbFetch(`/rest/v1/profiles?id=eq.${sbSession.user.id}`, { method: "PATCH", headers: JSON_HEADERS, body: JSON.stringify({ display_name: String(next.displayName || "").slice(0, 40), bio: String(next.bio || "").slice(0, 200), avatar_url: next.avatar || null, cover: next.cover || null, location: String(next.location || "").slice(0, 80) || null, link: String(next.link || "").slice(0, 200) || null }) }).catch((e) => showToast(e.message));
        showToast(t.saveChanges + " ✓");
        setShowEditProfile(false);
    }
    function addDevice(username, method) {
        setUsers((prev) => {
            const u = prev[username];
            if (!u)
                return prev;
            const device = { id: "d-" + Date.now() + "-" + Math.floor(Math.random() * 1000), label: guessDevice(), method, at: Date.now() };
            const devices = [device, ...(u.devices || [])].slice(0, 6);
            const next = { ...prev, [username]: { ...u, devices } };
            storageSet("lakou:users", next, true);
            return next;
        });
    }
    function removeDevice(username, deviceId) {
        const u = users[username];
        if (!u)
            return;
        const nextDevices = (u.devices || []).filter((d) => d.id !== deviceId);
        persistUsers({ ...users, [username]: { ...u, devices: nextDevices } });
        showToast(t.deviceRemoved);
    }
    async function handleSbAuth() {
        const email = (authForm.email || "").trim().toLowerCase();
        const username = (authForm.username || "").trim().toLowerCase();
        const password = authForm.password || "";
        const signup = authMode === "signup";
        if (!email || !password || (signup && !username)) {
            setAuthError(t.errorRequired);
            return;
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            setAuthError("E-mail non valide.");
            return;
        }
        if (signup && !/^[a-z0-9._]{3,20}$/.test(username)) {
            setAuthError("Nom d'utilisateur : 3 à 20 lettres minuscules, chiffres, point ou tiret bas.");
            return;
        }
        if (signup && password.length < 6) {
            setAuthError("Mot de passe : 6 caractères minimum.");
            return;
        }
        setAuthError("");
        try {
            const data = await sbFetch(signup ? "/auth/v1/signup" : "/auth/v1/token?grant_type=password", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify(signup ? { email, password, data: { username } } : { email, password }),
            });
            if (!data.access_token) {
                setAuthMode("login");
                setAuthError("Compte créé. Confirme ton e-mail, puis connecte-toi.");
                return;
            }
            sbSave(data);
            const { names } = await syncFromServer();
            const me = names[data.user.id];
            if (!me) {
                setAuthError("Profil introuvable. Réessaie.");
                return;
            }
            setCurrentUser(me);
            if (signup) {
                setOnboardingUser(me);
                setView("onboarding");
            }
            else
                setView("feed");
            showToast(t.welcomeBack + ", " + me);
        }
        catch (err) {
            setAuthError(err.message);
        }
    }
    async function handleAuthSubmit(e) {
        e.preventDefault();
        if (SB_ON && sbOnline)
            return handleSbAuth();
        const username = (authForm.username || "").trim().toLowerCase();
        const password = authForm.password;
        if (!username || !password) {
            setAuthError(t.errorRequired);
            return;
        }
        if (authMode === "signup" && !/^[a-z0-9._]{3,20}$/.test(username)) {
            setAuthError("Nom d'utilisateur : 3 à 20 lettres minuscules, chiffres, point ou tiret bas.");
            return;
        }
        if (authMode === "signup" && password.length < 6) {
            setAuthError("Mot de passe : 6 caractères minimum.");
            return;
        }
        if (authMode === "signup") {
            if (users[username]) {
                setAuthError(t.errorTaken);
                return;
            }
            const salt = Math.random().toString(36).slice(2);
            const next = { ...users, [username]: { password: await hashPass(salt, password), salt, method: "email", followers: [], following: [], joinedAt: Date.now(), verified: false, verifyPending: false, banned: false, streak: { count: 1, last: todayKey() }, points: 0, twoFA: false, interests: [], devices: [], cover: "", avatar: "", bio: "", location: "", link: "", friendsPrivate: false, friendApprovals: [] } };
            persistUsers(next);
            const nextOrder = [...userOrder, username];
            setUserOrder(nextOrder);
            storageSet("lakou:userOrder", nextOrder, true);
            setCurrentUser(username);
            addDevice(username, "email");
            setOnboardingUser(username);
            setView("onboarding");
            setAuthError("");
            showToast(t.welcomeBack + ", " + username);
        }
        else {
            const u = users[username];
            if (!u) {
                setAuthError(t.errorInvalid);
                return;
            }
            const given = u.salt ? await hashPass(u.salt, password) : password; // anciens comptes : mot de passe non haché
            if (u.password !== given) {
                setAuthError(t.errorWrongPass);
                return;
            }
            if (!u.salt) {
                const salt = Math.random().toString(36).slice(2);
                u.password = await hashPass(salt, password);
                u.salt = salt;
            }
            if (u.banned) {
                setAuthError(t.banned);
                return;
            }
            const last = u.streak?.last;
            let streak = u.streak || { count: 0, last: null };
            if (last !== todayKey()) {
                const yesterday = new Date(Date.now() - 86400000).toDateString();
                streak = { count: last === yesterday ? (streak.count || 0) + 1 : 1, last: todayKey() };
            }
            const nextU = { ...users, [username]: { ...u, streak } };
            persistUsers(nextU);
            setCurrentUser(username);
            addDevice(username, "email");
            setView("feed");
            setAuthError("");
            showToast(t.welcomeBack + ", " + username);
        }
    }
    function handleGoogleAuth(displayName, email) {
        const cleanEmail = (email || "").trim().toLowerCase();
        if (!cleanEmail)
            return;
        const existing = Object.keys(users).find((u) => (users[u].googleEmail || "").toLowerCase() === cleanEmail);
        if (existing) {
            if (users[existing].banned) {
                showToast(t.banned);
                return;
            }
            setCurrentUser(existing);
            addDevice(existing, "google");
            setView("feed");
            showToast(t.welcomeBack + ", " + existing);
            return;
        }
        const base = (cleanEmail.split("@")[0] || displayName.replace(/\s+/g, "").toLowerCase()) || "user";
        let uname = base, i = 1;
        while (users[uname]) {
            uname = base + i;
            i++;
        }
        const newUser = { password: null, method: "google", googleEmail: cleanEmail, displayName, followers: [], following: [], joinedAt: Date.now(), verified: false, verifyPending: false, banned: false, streak: { count: 1, last: todayKey() }, points: 0, twoFA: false, interests: [], devices: [], cover: "", avatar: "", bio: "", location: "", link: "", friendsPrivate: false, friendApprovals: [] };
        const next = { ...users, [uname]: newUser };
        persistUsers(next);
        const nextOrder = [...userOrder, uname];
        setUserOrder(nextOrder);
        storageSet("lakou:userOrder", nextOrder, true);
        setCurrentUser(uname);
        addDevice(uname, "google");
        setOnboardingUser(uname);
        setView("onboarding");
        showToast(t.welcomeBack + ", " + uname);
    }
    function handlePhoneSendCode(phone) {
        const clean = (phone || "").trim();
        if (!clean)
            return;
        const code = generateCode();
        setPendingPhone(clean);
        setPendingPhoneCode(code);
        showToast(t.codeSentDemo + code);
    }
    function handlePhoneVerify(phone, code) {
        const clean = (phone || "").trim();
        if (clean !== pendingPhone || !code || code.trim() !== pendingPhoneCode)
            return false;
        const existing = Object.keys(users).find((u) => users[u].phone === clean);
        if (existing) {
            if (users[existing].banned) {
                showToast(t.banned);
                return true;
            }
            setCurrentUser(existing);
            addDevice(existing, "phone");
            setView("feed");
            showToast(t.welcomeBack + ", " + existing);
            return true;
        }
        const base = "user" + clean.replace(/\D/g, "").slice(-6);
        let uname = base, i = 1;
        while (users[uname]) {
            uname = base + i;
            i++;
        }
        const newUser = { password: null, method: "phone", phone: clean, followers: [], following: [], joinedAt: Date.now(), verified: false, verifyPending: false, banned: false, streak: { count: 1, last: todayKey() }, points: 0, twoFA: false, interests: [], devices: [], cover: "", avatar: "", bio: "", location: "", link: "", friendsPrivate: false, friendApprovals: [] };
        const next = { ...users, [uname]: newUser };
        persistUsers(next);
        const nextOrder = [...userOrder, uname];
        setUserOrder(nextOrder);
        storageSet("lakou:userOrder", nextOrder, true);
        setCurrentUser(uname);
        addDevice(uname, "phone");
        setOnboardingUser(uname);
        setView("onboarding");
        showToast(t.welcomeBack + ", " + uname);
        return true;
    }
    function handleForgotSendCode(username) {
        const clean = (username || "").trim();
        if (!users[clean])
            return false;
        const code = generateCode();
        setPendingRecoveryUser(clean);
        setPendingRecoveryCode(code);
        showToast(t.codeSentDemo + code);
        return true;
    }
    function handleForgotReset(username, code, newPassword) {
        const clean = (username || "").trim();
        if (clean !== pendingRecoveryUser || !code || code.trim() !== pendingRecoveryCode || !newPassword)
            return false;
        persistUsers({ ...users, [clean]: { ...users[clean], password: newPassword } });
        setPendingRecoveryCode(null);
        showToast(t.passwordResetSuccess);
        return true;
    }
    function completeOnboarding(interests, chosenLang) {
        if (sbSession && Array.isArray(interests)) {
            const words = { sport: "sport", motivation: "motivation", music: "musique", humor: "humour", tech: "tech", education: "education" };
            sbFetch(`/rest/v1/profiles?id=eq.${sbSession.user.id}`, { method: "PATCH", headers: JSON_HEADERS, body: JSON.stringify({ interests: interests.map((k) => words[k] || String(k).toLowerCase()).slice(0, 10) }) }).catch(() => { });
        }
        if (onboardingUser && users[onboardingUser]) {
            persistUsers({ ...users, [onboardingUser]: { ...users[onboardingUser], interests: interests || [] } });
        }
        if (chosenLang)
            setLang(chosenLang);
        setOnboardingUser(null);
        setView("feed");
    }
    const [uploadError, setUploadError] = useState("");
    const [uploading, setUploading] = useState(false);
    async function handleUpload(desc, file) {
        setUploadError("");
        if (!currentUser) {
            setView("auth");
            return;
        }
        if (!file) {
            setUploadError("Choisis d'abord une vidéo.");
            return;
        }
        // certains téléphones ne donnent pas le type du fichier : on le déduit du nom
        if (!file.type) {
            const ext = (file.name.split(".").pop() || "").toLowerCase();
            const guessed = { mp4: "video/mp4", m4v: "video/mp4", mov: "video/quicktime", webm: "video/webm", "3gp": "video/3gpp" }[ext];
            if (guessed)
                file = new File([file], file.name, { type: guessed });
        }
        // photos et textes : gardés sur cet appareil (pas encore publiés sur le serveur)
        if (!file.type.startsWith("video/")) {
            sessionClips.unshift({ id: "local-" + Date.now(), owner: currentUser, desc: desc || "", src: URL.createObjectURL(file), image: true, likes: 0 });
            showToast("Photo gardée sur cet appareil seulement. Seules les vidéos sont publiées.");
            setView("feed");
            return;
        }
        // hors ligne (aperçu de Claude, pas d'internet) : sur l'appareil, dit clairement
        if (!sbOnline) {
            sessionClips.unshift({ id: "local-" + Date.now(), owner: currentUser, desc: desc || "", src: URL.createObjectURL(file), image: false, likes: 0 });
            showToast("Pas de connexion au serveur : vidéo gardée sur cet appareil seulement.");
            setView("feed");
            return;
        }
        // connecté à l'écran mais la session a expiré : il faut se reconnecter, sinon rien n'est envoyé
        if (!sbSession) {
            setUploadError("Ta session a expiré. Reconnecte-toi, puis publie à nouveau.");
            setCurrentUser(null);
            setView("auth");
            return;
        }
        setUploading(true);
        try {
            setUploadError("");
            showToast("Préparation de la vidéo…");
            const supported = ["video/mp4", "video/webm", "video/quicktime"].includes(file.type);
            file = await compressVideo(file, !supported); // un format inconnu est converti
            if (!["video/mp4", "video/webm", "video/quicktime"].includes(file.type))
                throw new Error("Format de vidéo non pris en charge. Utilise une vidéo MP4.");
            showToast("Envoi en cours…");
            await sbUploadClip(file, desc, pickedSound?.name);
            pickedSound = null;
            await syncFromServer();
            showToast("Vidéo publiée ✓");
            setView("feed");
        }
        catch (e) {
            setUploadError(e.message || "L'envoi a échoué. Réessaie.");
        }
        finally {
            setUploading(false);
        }
    }
    // Vues des vidéos du serveur : comptées par la base (voir recordView). Ici, seulement les vidéos locales.
    async function recordView(id, watched, duration) {
        if (!isUuid(id) || !sbSession || !sbOnline)
            return;
        try {
            const counted = await sbFetch("/rest/v1/rpc/record_view", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ p_clip: id, p_watch: Number(watched.toFixed(2)), p_duration: Number(duration.toFixed(2)) }) });
            if (counted === true)
                setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, views: (v.views || 0) + 1 } : v)));
        }
        catch (e) { }
    }
    function registerView(id) {
        if (isUuid(id))
            return;
        setVideos((prev) => {
            const next = prev.map((v) => (v.id === id ? { ...v, views: v.views + 1 } : v));
            storageSet("lakou:videos", next, true);
            return next;
        });
    }
    // Un seul like par compte. onlyAdd (double tap) : ajoute sans jamais retirer.
    function toggleLike(id, onlyAdd) {
        if (!currentUser) {
            setView("auth");
            return;
        }
        const vid = videos.find((v) => v.id === id);
        if (!vid)
            return;
        const had = (vid.likedBy || []).includes(currentUser);
        if (had && onlyAdd)
            return;
        if (isUuid(id)) {
            (had ? sbFetch(`/rest/v1/likes?clip_id=eq.${id}&user_id=eq.${sbSession.user.id}`, { method: "DELETE" }) : sbFetch("/rest/v1/likes", { method: "POST", headers: JSON_HEADERS, body: JSON.stringify({ clip_id: id }) })).catch((e) => showToast(e.message));
        }
        setVideos((prev) => {
            const next = prev.map((v) => {
                if (v.id !== id)
                    return v;
                const by = v.likedBy || [];
                const liked = by.includes(currentUser);
                if (liked && onlyAdd)
                    return v;
                return { ...v, likes: Math.max(0, v.likes + (liked ? -1 : 1)), likedBy: liked ? by.filter((u) => u !== currentUser) : [...by, currentUser] };
            });
            storageSet("lakou:videos", next, true);
            return next;
        });
        if (!had && vid.owner !== currentUser)
            pushNotification(vid.owner, { type: "like", from: currentUser, videoId: id });
    }
    const mySharedRef = useRef(new Set()); // vidéos que cette personne a déjà partagées
    function registerShare(id) {
        if (!currentUser || !sbSession || !isUuid(id))
            return;
        if (mySharedRef.current.has(id))
            return; // un seul partage compté par personne et par vidéo
        mySharedRef.current.add(id);
        sbFetch("/rest/v1/clip_shares?on_conflict=user_id,clip_id", { method: "POST", headers: { "Content-Type": "application/json", Prefer: "resolution=ignore-duplicates,return=minimal" }, body: JSON.stringify({ clip_id: id }) }).catch(() => { });
        setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, shares: (v.shares || 0) + 1 } : v)));
    }
    function addComment(id, text) {
        if (!currentUser) {
            setView("auth");
            return;
        }
        const vid = videos.find((v) => v.id === id);
        if (isUuid(id))
            sbFetch("/rest/v1/comments", { method: "POST", headers: JSON_HEADERS, body: JSON.stringify({ clip_id: id, body: String(text).slice(0, 300) }) }).catch((e) => showToast(e.message));
        setVideos((prev) => {
            const next = prev.map((v) => (v.id === id ? { ...v, commentsArr: [...(v.commentsArr || []), { author: currentUser, text, ts: Date.now() }] } : v));
            storageSet("lakou:videos", next, true);
            return next;
        });
        if (vid && vid.owner !== currentUser)
            pushNotification(vid.owner, { type: "comment", from: currentUser, videoId: id, text });
        const mentioned = (text.match(/@([a-zA-Z0-9_]+)/g) || []).map((m) => m.slice(1));
        mentioned.forEach((m) => { if (m !== currentUser && users[m])
            pushNotification(m, { type: "mention", from: currentUser, videoId: id }); });
    }
    function deleteVideo(id) {
        const next = videos.filter((v) => v.id !== id);
        persistVideos(next);
    }
    function moderateVideo(id, action) {
        if (action === "remove") {
            deleteVideo(id);
            return;
        }
        const vid = videos.find((v) => v.id === id);
        if (action === "removeMonetization") {
            persistVideos(videos.map((v) => (v.id === id ? { ...v, monetizationDisabled: true, flagged: false } : v)));
        }
        else if (action === "warn") {
            persistVideos(videos.map((v) => (v.id === id ? { ...v, flagged: false } : v)));
        }
        else if (action === "ban" && vid) {
            persistUsers({ ...users, [vid.owner]: { ...users[vid.owner], banned: true } });
            persistVideos(videos.map((v) => (v.id === id ? { ...v, flagged: false } : v)));
        }
    }
    function toggleFollow(owner, sourceClip) {
        if (!currentUser || currentUser === owner) {
            if (!currentUser)
                setView("auth");
            return;
        }
        const me = users[currentUser] || { followers: [], following: [] };
        const them = users[owner] || { followers: [], following: [] };
        const isFollowing = (me.following || []).includes(owner);
        if (sbIdOf[owner]) {
            (isFollowing ? sbFetch(`/rest/v1/follows?follower_id=eq.${sbSession.user.id}&following_id=eq.${sbIdOf[owner]}`, { method: "DELETE" }) : sbFetch("/rest/v1/follows", { method: "POST", headers: JSON_HEADERS, body: JSON.stringify({ following_id: sbIdOf[owner], source_clip: isUuid(sourceClip) ? sourceClip : null }) })).catch((e) => showToast(e.message));
        }
        const nextMe = { ...me, following: isFollowing ? me.following.filter((x) => x !== owner) : [...(me.following || []), owner] };
        const nextThem = { ...them, followers: isFollowing ? (them.followers || []).filter((x) => x !== currentUser) : [...(them.followers || []), currentUser] };
        persistUsers({ ...users, [currentUser]: nextMe, [owner]: nextThem });
        if (!isFollowing)
            pushNotification(owner, { type: "follow", from: currentUser });
    }
    function requestVerification() {
        if (!currentUser) {
            setView("auth");
            return;
        }
        persistUsers({ ...users, [currentUser]: { ...users[currentUser], verifyPending: true } });
        showToast(t.verifySubmitted);
    }
    function approveVerification(username) {
        persistUsers({ ...users, [username]: { ...users[username], verified: true, verifyPending: false } });
    }
    function submitReport(type, targetId, targetOwner, reason) {
        const next = [...reports, { id: "r-" + Date.now(), type, targetId, targetOwner, reporter: currentUser || "anonim", reason, ts: Date.now(), resolved: false }];
        persistReports(next);
        if (type === "video" && isUuid(targetId) && sbSession)
            sbFetch("/rest/v1/reports", { method: "POST", headers: JSON_HEADERS, body: JSON.stringify({ clip_id: targetId, reason: String(reason || "").slice(0, 300) }) }).catch((e) => showToast(e.message));
        showToast(t.reportSubmitted);
    }
    function resolveReport(id) {
        persistReports(reports.map((r) => (r.id === id ? { ...r, resolved: true } : r)));
    }
    function toggleTwoFA() {
        if (!currentUser)
            return;
        persistUsers({ ...users, [currentUser]: { ...users[currentUser], twoFA: !users[currentUser].twoFA } });
    }
    function markLesson(id) {
        if (!currentUser) {
            setView("auth");
            return;
        }
        const mine = academyProgress[currentUser] || [];
        if (mine.includes(id))
            return;
        persistAcademy({ ...academyProgress, [currentUser]: [...mine, id] });
    }
    function createCollection(name) {
        if (!currentUser || !name.trim())
            return;
        const mine = collections[currentUser] || {};
        persistCollections({ ...collections, [currentUser]: { ...mine, [name]: mine[name] || [] } });
    }
    function toggleInCollection(name, videoId) {
        if (!currentUser)
            return;
        const mine = collections[currentUser] || {};
        const list = mine[name] || [];
        const next = list.includes(videoId) ? list.filter((x) => x !== videoId) : [...list, videoId];
        persistCollections({ ...collections, [currentUser]: { ...mine, [name]: next } });
    }
    function getWallet(username) {
        return wallets[username] || { transactions: [] };
    }
    function earnedByUser(username) {
        return videos.filter((v) => v.owner === username).reduce((s, v) => s + (v.monetizationDisabled ? 0 : v.views * RATE_PER_VIEW), 0);
    }
    function walletBreakdown(username) {
        const earned = earnedByUser(username);
        const txs = getWallet(username).transactions || [];
        const locked = txs.filter((x) => x.status !== "Payée" && x.status !== "Refusée").reduce((s, x) => s + x.amount, 0);
        const paid = txs.filter((x) => x.status === "Payée").reduce((s, x) => s + x.amount, 0);
        return { earned, locked, paid, available: Math.max(0, earned - locked - paid) };
    }
    function requestWithdrawal(amount) {
        if (!currentUser) {
            setView("auth");
            return;
        }
        const { available } = walletBreakdown(currentUser);
        const value = Math.min(Number(amount) || 0, available);
        if (value <= 0) {
            showToast("Aucun solde disponible.");
            return;
        }
        const wallet = getWallet(currentUser);
        const tx = { id: "tx-" + Date.now(), user: currentUser, date: Date.now(), amount: value, type: "Retrait", status: "En attente", estimatedDate: Date.now() + 7 * 86400000 };
        const nextWallet = { ...wallet, transactions: [tx, ...(wallet.transactions || [])] };
        persistWallets({ ...wallets, [currentUser]: nextWallet });
        persistWithdrawals([tx, ...withdrawals]);
        showToast("Retrait demandé ✓");
    }
    function updateWithdrawalStatus(id, status) {
        const tx = withdrawals.find((x) => x.id === id);
        if (!tx)
            return;
        const nextWithdrawals = withdrawals.map((x) => x.id === id ? { ...x, status } : x);
        const wallet = getWallet(tx.user);
        const nextWallet = { ...wallet, transactions: (wallet.transactions || []).map((x) => x.id === id ? { ...x, status } : x) };
        persistWithdrawals(nextWithdrawals);
        persistWallets({ ...wallets, [tx.user]: nextWallet });
    }
    function updatePlatformSetting(key, value) {
        persistPlatformSettings({ ...platformSettings, [key]: value });
        showToast("Paramètre enregistré ✓");
    }
    function toggleFriendsPrivacy() {
        if (!currentUser)
            return;
        persistUsers({ ...users, [currentUser]: { ...users[currentUser], friendsPrivate: !users[currentUser].friendsPrivate } });
    }
    const totalViews = videos.reduce((s, v) => s + v.views, 0);
    const totalRevenue = totalViews * RATE_PER_VIEW;
    const myVideos = currentUser ? videos.filter((v) => v.owner === currentUser) : [];
    const myTotalViews = myVideos.reduce((s, v) => s + v.views, 0);
    const myWallet = currentUser ? getWallet(currentUser) : { transactions: [] };
    const myBreakdown = currentUser ? walletBreakdown(currentUser) : { earned: 0, locked: 0, paid: 0, available: 0 };
    const myTotalRevenue = myBreakdown.earned;
    const myPending = myBreakdown.locked;
    const myPaid = myBreakdown.paid;
    const myAvailable = myBreakdown.available;
    if (!ready || !splashDone)
        return _jsx(Splash, {});
    const myNotifs = currentUser ? (notifications[currentUser] || []) : [];
    const unreadNotifs = myNotifs.filter((n) => !n.read).length;
    const activeStories = stories.filter((s) => s.expiresAt > Date.now());
    const myChatIds = currentUser ? Object.keys(chats).filter((id) => id.split("|").includes(currentUser)) : [];
    const ctx = {
        feedRank, goBack, changeUsername, recordView,
        reloadData,
        lang, setLang, t, theme, themeMode, setThemeMode, videos, users, userOrder, collections, reports, academyProgress,
        currentUser, setCurrentUser, showToast, persistUsers, registerView, toggleLike, registerShare, addComment, toggleFollow,
        requestVerification, approveVerification, submitReport, resolveReport, toggleTwoFA, markLesson,
        createCollection, toggleInCollection, moderateVideo, deleteVideo, setView, myVideos, myTotalViews, myPending,
        totalViews, totalRevenue, handleUpload, uploadError, uploading,
        handleGoogleAuth, handlePhoneSendCode, handlePhoneVerify, handleForgotSendCode, handleForgotReset,
        completeOnboarding, removeDevice,
        stories: activeStories, postStory, viewStory, likeStory, replyStory,
        showStoryComposer, setShowStoryComposer, storyViewerOwner, setStoryViewerOwner,
        chats, sendMessage, chatIdFor, chatWith, setChatWith, myChatIds,
        notifications: myNotifs, unreadNotifs, markAllNotifsRead,
        showEditProfile, setShowEditProfile, updateProfile,
        searchQuery, setSearchQuery, profileTab, setProfileTab, profileOwner, setProfileOwner, connectionsTab, setConnectionsTab,
        wallets, withdrawals, platformSettings, getWallet, requestWithdrawal, updateWithdrawalStatus, updatePlatformSetting,
        toggleFriendsPrivacy, myWallet, myPaid, myTotalRevenue, myAvailable,
    };
    return (_jsx(ThemeCtx.Provider, { value: theme, children: _jsxs("div", { style: { background: theme.bg, minHeight: "100vh", color: theme.cream, fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", display: "flex", justifyContent: "center" }, children: [_jsx("style", { children: `
          
          .lk-display{font-family:system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif}
          .lk-mono{font-family:system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; font-variant-numeric:tabular-nums}
          .lk-scroll::-webkit-scrollbar{display:none}
          .lk-scroll{scrollbar-width:none}
          .lk-btn{cursor:pointer; border:none; transition:filter .15s ease, transform .15s ease}
          .lk-btn:hover{filter:brightness(1.1)}
          .lk-btn:focus-visible,.lk-navbtn:focus-visible{outline:2px solid currentColor;outline-offset:2px}
          @media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
          .lk-navbtn{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:none;cursor:pointer;padding:6px 10px}
          @keyframes lkpulse{0%{transform:scale(1)}40%{transform:scale(1.18)}100%{transform:scale(1)}}
          .lk-pulse{animation:lkpulse .45s ease}
          .lk-drawer{animation:lkdrawer .22s ease}
          @keyframes lkdrawer{from{transform:translateX(100%)}to{transform:none}}
          @keyframes lkheart{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}30%{opacity:1;transform:translate(-50%,-50%) scale(1.25)}55%{transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-90%) scale(.9)}}
          input:focus, button:focus-visible, textarea:focus{outline:2px solid ${theme.teal}; outline-offset:2px}
        ` }), _jsxs("div", { style: { width: "100%", maxWidth: 480, minHeight: view === "feed" ? 0 : "100vh", height: view === "feed" ? "100dvh" : "auto", display: "flex", flexDirection: "column", position: "relative", background: theme.bg2, borderLeft: `1px solid ${theme.edge}`, borderRight: `1px solid ${theme.edge}` }, children: [_jsxs("div", { style: { display: view === "feed" || view === "onboarding" ? "none" : "flex", alignItems: "center", justifyContent: view === "profile" ? "flex-end" : "space-between", padding: "14px 16px", position: "relative", borderBottom: `1px solid ${theme.edge}`, ...(view === "profile" && currentUser ? { position: "absolute", top: 0, right: 0, zIndex: 5, borderBottom: "none", padding: "12px 10px" } : {}) }, children: [view === "dashboard" && _jsx("b", { className: "lk-display", style: { position: "absolute", left: 0, right: 0, textAlign: "center", fontSize: 18, pointerEvents: "none" }, children: "Studio Lakou" }), _jsx("div", { style: { display: view === "profile" ? "none" : "flex", alignItems: "center", gap: 9 }, children: view !== "feed" && (_jsx("button", { className: "lk-btn", "aria-label": "Retour", onClick: goBack, style: { background: "none", color: theme.muted, marginRight: 2 }, children: _jsx(ArrowLeft, { size: 18 }) })) }), _jsxs("div", { style: { display: ["settings", "dashboard", "auth", "chats", "community", "notifications", "wallet", "discover"].includes(view) ? "none" : "flex", alignItems: "center", gap: 6 }, children: [view !== "profile" && _jsx("button", { className: "lk-btn", onClick: () => setView("search"), title: t.searchTitle, style: { background: "none", color: view === "search" ? theme.teal : theme.muted, padding: 6 }, children: _jsx(Search, { size: 18 }) }), currentUser && view !== "profile" && (_jsx("button", { className: "lk-btn", onClick: () => setView("chats"), title: t.chatsTitle, style: { position: "relative", background: "none", color: view === "chats" || view === "chatThread" ? theme.teal : theme.muted, padding: 6 }, children: _jsx(MessageCircle, { size: 18 }) })), currentUser && (_jsxs("button", { className: "lk-btn", onClick: () => setView("notifications"), title: t.notifTitle, style: { position: "relative", background: "none", color: view === "notifications" ? theme.teal : view === "profile" ? "#fff" : theme.muted, padding: 6, ...(view === "profile" ? { background: "rgba(0,0,0,.45)", borderRadius: "50%", padding: 8 } : {}) }, children: [_jsx(Bell, { size: 18 }), unreadNotifs > 0 && (_jsx("span", { style: { position: "absolute", top: 2, right: 2, width: 8, height: 8, borderRadius: "50%", background: theme.sunset, border: `1.5px solid ${theme.bg2}` } }))] })), currentUser && _jsx("button", { className: "lk-btn", onClick: () => setMenuOpen(true), title: "Plus", style: view === "profile" ? { background: "rgba(0,0,0,.45)", color: "#fff", borderRadius: "50%", padding: 7 } : { background: "none", color: theme.muted, padding: 6 }, children: _jsx(Menu, { size: 22 }) }), !currentUser && _jsx("button", { className: "lk-btn", onClick: () => setView("auth"), style: { background: theme.teal, color: "#fff", fontWeight: 700, fontSize: 12.5, padding: "7px 14px", borderRadius: 10 }, children: t.login })] })] }), _jsxs("div", { className: "lk-scroll", style: { flex: 1, minHeight: 0, overflowY: view === "feed" ? "hidden" : "auto" }, children: [view === "feed" && _jsx(FeedView, { ctx: ctx }), view === "discover" && _jsx(DiscoverView, { ctx: ctx }), view === "upload" && (currentUser ? _jsx(CameraView, { ctx: ctx }) : _jsx(UploadView, { ctx: ctx })), view === "publish" && _jsxs(_Fragment, { children: [pickedSound && _jsxs("div", { style: { padding: "12px 16px 0", fontSize: 12, color: theme.muted }, children: ["\u266B ", pickedSound.name] }), _jsx(UploadView, { ctx: ctx })] }), view === "wallet" && _jsx(WalletView, { ctx: ctx }), view === "profile" && _jsx(ProfileView, { ctx: ctx }), view === "connections" && _jsx(ConnectionsView, { ctx: ctx }), view === "settings" && _jsx(SettingsView, { ctx: ctx }), view === "auth" && _jsx(AuthView, { ctx: ctx, authMode: authMode, setAuthMode: setAuthMode, authForm: authForm, setAuthForm: setAuthForm, authError: authError, onSubmit: handleAuthSubmit }), view === "onboarding" && _jsx(OnboardingView, { ctx: ctx }), view === "reset" && _jsx(ResetPasswordView, { ctx: ctx }), view === "adminGate" && (_jsx(AdminGate, { t: t, theme: theme, adminPass: adminPass, setAdminPass: setAdminPass, adminError: adminError, onSubmit: (e) => { e.preventDefault(); setAdminError("Accès administrateur indisponible : authentification serveur requise."); } })), view === "admin" && _jsx(AdminDashboard, { ctx: ctx, onBack: goBack }), view === "dashboard" && _jsx(StudioView, { ctx: ctx }), view === "missions" && _jsx(MissionsView, { ctx: ctx }), view === "trending" && _jsx(TrendingView, { ctx: ctx }), view === "topcreators" && _jsx(TopCreatorsView, { ctx: ctx }), view === "collections" && _jsx(CollectionsView, { ctx: ctx }), view === "academy" && _jsx(AcademyView, { ctx: ctx }), view === "community" && _jsx(CommunityView, { ctx: ctx }), view === "live" && _jsx(LiveView, { ctx: ctx }), menuOpen && (_jsx("div", { onClick: () => setMenuOpen(false), style: { position: "fixed", inset: 0, zIndex: 60, background: "rgba(0,0,0,.55)", display: "flex", justifyContent: "flex-end" }, children: _jsx("div", { className: "lk-drawer lk-scroll", onClick: (e) => e.stopPropagation(), style: { width: "52%", minWidth: 196, maxWidth: 240, height: "100%", overflowY: "auto", background: theme.bg2 }, children: _jsx(MoreHubView, { ctx: { ...ctx, setView: (next) => { setMenuOpen(false); setView(next); } } }) }) })), view === "search" && _jsx(SearchView, { ctx: ctx }), view === "notifications" && _jsx(NotificationsView, { ctx: ctx }), view === "chats" && _jsxs(_Fragment, { children: [currentUser && _jsxs("button", { className: "lk-btn", onClick: () => setView("notifications"), style: { display: "flex", alignItems: "center", gap: 12, width: "100%", background: "none", color: theme.cream, padding: "14px 16px", textAlign: "left" }, children: [_jsx("span", { style: { background: theme.sunset, color: "#fff", borderRadius: "50%", padding: 10, display: "flex" }, children: _jsx(Bell, { size: 18 }) }), _jsx("b", { style: { flex: 1, fontSize: 14 }, children: "Activit\u00E9 et nouveaux abonn\u00E9s" }), unreadNotifs > 0 && _jsx("span", { style: { fontSize: 12, color: theme.sunset }, children: unreadNotifs }), _jsx(ChevronRight, { size: 16 })] }), _jsx(ChatsListView, { ctx: ctx })] }), view === "chatThread" && _jsx(ChatThreadView, { ctx: ctx })] }), ctx.storyViewerOwner && _jsx(StoryViewerModal, { ctx: ctx }), ctx.showStoryComposer && _jsx(StoryComposerModal, { ctx: ctx }), ctx.showEditProfile && _jsx(EditProfileModal, { ctx: ctx }), view !== "admin" && view !== "adminGate" && view !== "onboarding" && !["dashboard", "community", "settings", "notifications", "wallet"].includes(view) && (_jsx("div", { style: { display: "flex", justifyContent: "space-around", alignItems: "center", padding: "6px 2px", borderTop: `1px solid ${view === "feed" ? "#222" : theme.edge}`, background: view === "feed" ? "#000" : theme.bg2 }, children: [["feed", Home, "Accueil"], ["discover", Compass, "Amis"], ["upload", Plus, ""], ["chats", MessageCircle, "Messages"], ["profile", User, "Profil"]].map(([key, Icon, label]) => {
                                const on = view === key || (key === "profile" && view === "auth");
                                const color = view === "feed" ? (on ? "#fff" : "#999") : (on ? theme.cream : theme.muted);
                                return (_jsxs("button", { className: "lk-navbtn", "aria-label": label || t.tabUpload, style: { color, position: "relative", minWidth: 58 }, onClick: () => { if (key === "feed" && view === "feed")
                                        homeRefresh?.(); if (key === "profile")
                                        ctx.setProfileOwner?.(null); setView(key === "profile" && !currentUser ? "auth" : key); }, children: [label ? _jsx(Icon, { size: 22, fill: on && key !== "discover" ? "currentColor" : "none" }) : _jsx("span", { style: { background: theme.teal, color: "#fff", borderRadius: 10, padding: "5px 13px", display: "flex" }, children: _jsx(Plus, { size: 20 }) }), label && _jsx("span", { style: { fontSize: 10.5, fontWeight: 600 }, children: label }), key === "chats" && unreadNotifs > 0 && _jsx("span", { style: { position: "absolute", top: 0, right: 6, background: theme.sunset, color: "#fff", borderRadius: 10, padding: "0 5px", fontSize: 10, fontWeight: 700 }, children: unreadNotifs > 99 ? "99+" : unreadNotifs })] }, key));
                            }) })), _jsx("div", { style: {
                                position: "fixed", left: "50%", bottom: 86, transform: `translate(-50%, ${toastMsg ? "0" : "12px"})`,
                                opacity: toastMsg ? 1 : 0, transition: "opacity .2s ease, transform .2s ease",
                                background: theme.cream, color: "#fff", padding: "10px 16px", borderRadius: 10, fontSize: 12.5, fontWeight: 700,
                                pointerEvents: "none", zIndex: 50, maxWidth: 320, textAlign: "center",
                            }, children: toastMsg })] })] }) }));
}
function NavBtn({ theme, active, icon, label, onClick, accent }) {
    return (_jsxs("button", { className: "lk-navbtn", onClick: onClick, style: { color: active ? theme.gold : theme.muted }, children: [_jsx("div", { style: accent ? { background: `${theme.teal}`, borderRadius: 10, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" } : {}, children: icon }), _jsx("span", { style: { fontSize: 10.5, fontWeight: 600 }, children: label })] }));
}
function LevelBadge({ theme, level, label, size }) {
    const c = LEVEL_COLORS[level];
    return (_jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, background: c + "22", border: `1px solid ${c}`, color: c, borderRadius: 10, padding: size === "sm" ? "2px 8px" : "4px 10px", fontSize: size === "sm" ? 9.5 : 11, fontWeight: 700 }, children: [_jsx(Award, { size: size === "sm" ? 10 : 12 }), " ", label] }));
}
function BadgeChip({ theme, icon, label, color }) {
    return (_jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, background: (color || theme.teal) + "22", border: `1px solid ${color || theme.teal}`, color: color || theme.teal, borderRadius: 10, padding: "2px 8px", fontSize: 9.5, fontWeight: 700 }, children: [icon, " ", label] }));
}
function computeBadges(ctx, username) {
    const { t, videos, users, userOrder } = ctx;
    const u = users[username];
    if (!u)
        return [];
    const badges = [];
    if (u.verified)
        badges.push({ icon: _jsx(BadgeCheck, { size: 10 }), label: t.badgeVerified, color: ctx.theme.teal });
    const totals = {};
    videos.forEach((v) => { totals[v.owner] = (totals[v.owner] || 0) + v.views; });
    const ranked = Object.entries(totals).sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x[0]);
    if (ranked.includes(username))
        badges.push({ icon: _jsx(TrendingUp, { size: 10 }), label: t.badgeTop, color: ctx.theme.gold });
    const myViews = totals[username] || 0;
    const daysSinceJoin = (Date.now() - (u.joinedAt || Date.now())) / 86400000;
    if (daysSinceJoin < 14 && myViews > 500)
        badges.push({ icon: _jsx(Flame, { size: 10 }), label: t.badgeRising, color: ctx.theme.sunset });
    if (userOrder.indexOf(username) >= 0 && userOrder.indexOf(username) < 5)
        badges.push({ icon: _jsx(Sparkles, { size: 10 }), label: t.badgeEarly, color: "#D6C2FF" });
    return badges;
}
/* ---------------- SUPABASE (comptes, vidéos, likes, commentaires, abonnements) ---------------- */
// La clé « publishable » est faite pour être dans l'app : la sécurité vient des règles RLS de la base.
const SB_URL = "https://odvtqgsnpblkgedfmwzo.supabase.co";
const SB_KEY = "sb_publishable_iil3ZfqzxkxZR2zdDGK3Gw_nhgGXoaU";
const SB_ON = true;
let sbOnline = true; // devient faux si le serveur est inaccessible (par exemple dans l'aperçu de Claude)
async function sbCheck() {
    try {
        const r = await fetch(SB_URL + "/auth/v1/health", { headers: { apikey: SB_KEY } });
        sbOnline = r.ok;
    }
    catch (e) {
        sbOnline = false;
    }
    return sbOnline;
}
const isUuid = (id) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(id));
let recoveryToken = null; // jeton reçu par e-mail pour choisir un nouveau mot de passe
try {
    const hash = new URLSearchParams(location.hash.slice(1));
    if (hash.get("type") === "recovery" && hash.get("access_token")) {
        recoveryToken = hash.get("access_token");
        history.replaceState(null, "", location.pathname + location.search);
    }
}
catch (e) { }
let oauthTokens = null; // jetons reçus au retour de « Continuer avec Google »
try {
    const h = new URLSearchParams(location.hash.slice(1));
    if (h.get("access_token") && h.get("refresh_token") && h.get("type") !== "recovery") {
        oauthTokens = { access_token: h.get("access_token"), refresh_token: h.get("refresh_token"), expires_at: Number(h.get("expires_at")) || Math.floor(Date.now() / 1000) + Number(h.get("expires_in") || 3600) };
        history.replaceState(null, "", location.pathname + location.search);
    }
}
catch (e) { }
let deepLinkClip = null; // vidéo ouverte depuis un lien partagé (#video=…)
try {
    const dl = new URLSearchParams(location.hash.slice(1)).get("video");
    if (dl && /^[0-9a-f-]{36}$/i.test(dl)) {
        deepLinkClip = dl;
        history.replaceState(null, "", location.pathname + location.search);
    }
}
catch (e) { }
let sbSession = null; // { access_token, refresh_token, expires_at, user }
const sbIdOf = {}; // nom d'utilisateur -> id du compte
try {
    sbSession = JSON.parse(localStorage.getItem("lakou:sb") || "null");
}
catch (e) { }
function sbSave(s) {
    sbSession = s;
    try {
        s ? localStorage.setItem("lakou:sb", JSON.stringify(s)) : localStorage.removeItem("lakou:sb");
    }
    catch (e) { }
}
const JSON_HEADERS = { "Content-Type": "application/json", Prefer: "return=minimal" };
function friendly(data, status) {
    const m = String(data?.msg || data?.message || data?.error_description || data?.error || "");
    if (/invalid login/i.test(m))
        return "E-mail ou mot de passe incorrect.";
    if (/already registered|already been registered/i.test(m))
        return "Cet e-mail a déjà un compte.";
    if (/not confirmed/i.test(m))
        return "Confirme d'abord ton e-mail, puis reconnecte-toi.";
    if (/database error saving/i.test(m))
        return "Ce nom d'utilisateur est déjà pris ou n'est pas valide.";
    if (m === "username_taken")
        return "Ce nom d'utilisateur est déjà pris.";
    if (m === "invalid_username")
        return "Nom invalide : 3 à 20 lettres minuscules, chiffres, point ou tiret bas.";
    if (m === "reserved_username")
        return "Ce nom est réservé. Choisis-en un autre.";
    if (m === "too_soon")
        return "Tu peux changer ton nom une fois tous les 14 jours.";
    if (m === "not_authenticated")
        return "Connecte-toi d'abord.";
    if (/reserved_username/i.test(m))
        return "Ce nom est réservé. Choisis-en un autre.";
    if (/rate limit|too many/i.test(m))
        return "Trop d'essais. Attends quelques minutes.";
    if (/duplicate key/i.test(m))
        return "Déjà fait.";
    return m || "Erreur réseau (" + (status || "?") + "). Vérifie ta connexion.";
}
async function sbRefresh() {
    if (!sbSession?.refresh_token)
        return false;
    try {
        const res = await fetch(SB_URL + "/auth/v1/token?grant_type=refresh_token", { method: "POST", headers: { apikey: SB_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: sbSession.refresh_token }) });
        const data = await res.json();
        if (!res.ok || !data.access_token) {
            sbSave(null);
            return false;
        }
        sbSave(data);
        return true;
    }
    catch (e) {
        return false;
    }
}
async function sbFetch(path, options = {}, retry = true) {
    const headers = { apikey: SB_KEY, ...options.headers };
    if (sbSession)
        headers.Authorization = "Bearer " + sbSession.access_token;
    let res;
    try {
        res = await fetch(SB_URL + path, { ...options, headers });
    }
    catch (e) {
        throw new Error("Pas de connexion à internet.");
    }
    if (res.status === 401 && sbSession && retry && (await sbRefresh()))
        return sbFetch(path, options, false);
    const text = await res.text();
    let data = null;
    try {
        data = text ? JSON.parse(text) : null;
    }
    catch (e) { }
    if (!res.ok)
        throw new Error(friendly(data, res.status));
    return data;
}
async function sbUploadClip(file, desc, soundName) {
    if (!sbSession)
        throw new Error("Connecte-toi pour publier.");
    if (!file.type.startsWith("video/"))
        throw new Error("Seules les vidéos peuvent être publiées pour l'instant.");
    if (file.size > 50 * 1024 * 1024)
        throw new Error("Vidéo trop lourde (50 Mo maximum).");
    const ext = (file.type.includes("mp4") ? "mp4" : file.type.includes("quicktime") ? "mov" : "webm");
    const path = `${sbSession.user.id}/${Date.now()}.${ext}`;
    await sbFetch("/storage/v1/object/videos/" + path, { method: "POST", headers: { "Content-Type": file.type }, body: file });
    await sbFetch("/rest/v1/clips", { method: "POST", headers: JSON_HEADERS, body: JSON.stringify({ description: desc || "", path, sound_name: soundName || null }) });
}
async function sbList() { return []; }
// Photos de profil : réduites puis envoyées sur le serveur (sinon elles disparaissent à la relance)
function shrinkImage(dataUrl, max) {
    return new Promise((ok, ko) => {
        const img = new Image();
        img.onload = () => {
            const k = Math.min(1, max / Math.max(img.width, img.height));
            const c = document.createElement("canvas");
            c.width = Math.round(img.width * k);
            c.height = Math.round(img.height * k);
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            c.toBlob((b) => (b ? ok(b) : ko(new Error("Image illisible."))), "image/jpeg", 0.82);
        };
        img.onerror = () => ko(new Error("Image illisible."));
        img.src = dataUrl;
    });
}
async function sbUploadImage(blob, name) {
    const path = `${sbSession.user.id}/${name}`;
    await sbFetch("/storage/v1/object/profiles/" + path, { method: "POST", headers: { "Content-Type": "image/jpeg", "x-upsert": "true" }, body: blob });
    return `${SB_URL}/storage/v1/object/public/profiles/${path}?v=${Date.now()}`;
}
// la couverture est soit une couleur, soit une photo
const coverBg = (c) => (/^(https?:|data:)/.test(c || "") ? `center / cover no-repeat url("${c}")` : c);
/* ---------------- FEED ---------------- */
let homeRefresh = null;
// Le mot de passe n'est jamais gardé en clair (SHA-256 avec un sel propre à chaque compte).
async function hashPass(salt, password) {
    if (!window.crypto?.subtle)
        return password;
    const bytes = new TextEncoder().encode(salt + ":" + password);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest)].map((x) => x.toString(16).padStart(2, "0")).join("");
} // appelé quand on retouche « Accueil » sur le fil
// Tirer vers le bas quand on est tout en haut relance le chargement.
function usePull(ref, onRefresh) {
    const [busy, setBusy] = useState(false);
    const latest = useRef(onRefresh);
    latest.current = onRefresh;
    const running = useRef(false);
    const run = async () => {
        if (running.current)
            return;
        running.current = true;
        setBusy(true);
        await Promise.all([latest.current(), new Promise((ok) => setTimeout(ok, 900))]);
        running.current = false;
        setBusy(false);
    };
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        let startY = null;
        const start = (e) => { startY = el.scrollTop <= 0 ? e.touches[0].clientY : null; };
        const end = (e) => { if (startY !== null && el.scrollTop <= 0 && e.changedTouches[0].clientY - startY > 70)
            run(); startY = null; };
        el.style.overscrollBehaviorY = "contain";
        el.addEventListener("touchstart", start, { passive: true });
        el.addEventListener("touchend", end, { passive: true });
        return () => { el.removeEventListener("touchstart", start); el.removeEventListener("touchend", end); };
    }, []);
    return [busy, run];
}
function Dots({ color }) {
    return (_jsxs("div", { role: "status", "aria-label": "Actualisation", style: { display: "flex", justifyContent: "center", gap: 7, padding: 8 }, children: [_jsx("style", { children: `@keyframes lkdots{from{transform:translateX(-14px)}to{transform:translateX(14px)}}` }), [0, 1, 2].map((i) => _jsx("span", { style: { width: 8, height: 8, borderRadius: "50%", background: color, animation: `lkdots .5s ease-in-out ${i * 0.1}s infinite alternate` } }, i))] }));
}
const mix = (id, seed) => Math.imul([...String(id)].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7) ^ Math.imul(seed, 2654435761), 1597334677) >>> 0;
const savedIds = new Set(); // favoris, gardés le temps de la session
function FeedView({ ctx }) {
    const { t, theme, videos } = ctx;
    const refs = useRef({});
    const [whyFor, setWhyFor] = useState(null);
    const [commentsFor, setCommentsFor] = useState(null);
    const [commentText, setCommentText] = useState("");
    const [reportFor, setReportFor] = useState(null);
    const [tab, setTab] = useState("forYou");
    const [activeId, setActiveId] = useState(null);
    const [muted, setMuted] = useState(true);
    const [local, setLocal] = useState(() => [...sessionClips]); // vidéos de test : jamais publiées ni enregistrées
    const [remote, setRemote] = useState([]);
    useEffect(() => { if (SB_ON)
        sbList().then(setRemote).catch((e) => ctx.showToast(e.message)); }, []);
    const following = (ctx.currentUser && ctx.users[ctx.currentUser]?.following) || [];
    const [hiddenIds, setHiddenIds] = useState([]);
    const byId = new Map(videos.map((v) => [v.id, v]));
    const ranked = ctx.feedRank ? ctx.feedRank.map((r) => byId.get(r.id)).filter(Boolean) : null;
    const reasons = new Map((ctx.feedRank || []).map((r) => [r.id, r.reason]));
    const shared = deepLinkClip ? byId.get(deepLinkClip) : null;
    const forYou0 = ranked ? [...local, ...ranked] : [...local, ...remote, ...videos];
    const forYou = shared ? [shared, ...forYou0.filter((v) => v.id !== shared.id)] : forYou0;
    const base = (tab === "following" ? videos.filter((v) => following.includes(v.owner)) : forYou).filter((v) => !hiddenIds.includes(v.id));
    const [seed, setSeed] = useState(0); // 0 = ordre normal, sinon ordre mélangé (seulement sans classement serveur)
    const list = seed && !ranked ? [...base].sort((a, b) => mix(a.id, seed) - mix(b.id, seed)) : base;
    const hideVideo = (id) => {
        setHiddenIds((prev) => [...prev, id]);
        if (isUuid(id) && sbSession)
            sbFetch("/rest/v1/clip_feedback", { method: "POST", headers: JSON_HEADERS, body: JSON.stringify({ clip_id: id, kind: "not_interested" }) }).catch((e) => ctx.showToast(e.message));
        ctx.showToast("Compris. On t'en montrera moins.");
    };
    const scroller = useRef(null);
    const [busy, refresh] = usePull(scroller, async () => {
        deepLinkClip = null;
        await ctx.reloadData();
        if (SB_ON)
            await sbList().then(setRemote).catch((e) => ctx.showToast(e.message));
        const shown = activeId || list[0]?.id;
        let next = Date.now() % 100000 || 1;
        for (let i = 0; i < 20 && base.length > 1 && [...base].sort((a, b) => mix(a.id, next) - mix(b.id, next))[0].id === shown; i++)
            next++;
        setSeed(next);
        setActiveId(null);
    });
    // après le mélange, revenir sur la première vidéo (le navigateur garde sinon l'ancienne)
    useEffect(() => { if (scroller.current)
        scroller.current.scrollTop = 0; }, [seed]);
    useEffect(() => { homeRefresh = refresh; return () => { homeRefresh = null; }; });
    const ids = list.map((v) => v.id).join("|") + seed;
    useEffect(() => {
        const observers = list.map((v) => {
            const el = refs.current[v.id];
            if (!el)
                return null;
            const io = new IntersectionObserver(([entry]) => {
                if (entry.intersectionRatio >= 0.6)
                    setActiveId(v.id);
            }, { threshold: 0.6 });
            io.observe(el);
            return io;
        });
        return () => observers.forEach((o) => o && o.disconnect());
    }, [ids]);
    useEffect(() => {
        if (!activeId || /^(local|sb)-/.test(String(activeId)))
            return;
        const timer = setTimeout(() => ctx.registerView(activeId), 2500);
        return () => clearTimeout(timer);
    }, [activeId]);
    const addLocal = (e) => {
        const file = e.target.files[0];
        if (!file)
            return;
        setLocal((prev) => [{ id: "local-" + Date.now(), owner: ctx.currentUser || "Test", desc: file.name, src: URL.createObjectURL(file), likes: 0 }, ...prev]);
        setTab("forYou");
        e.target.value = "";
    };
    const commentVideo = videos.find((v) => v.id === commentsFor);
    const labels = ctx.lang === "ht" ? ["Abònman", "Pou ou"] : ["Abonnements", "Pour toi"];
    const tabStyle = (on) => ({ background: "none", color: on ? "#fff" : "rgba(255,255,255,.6)", fontWeight: 700, fontSize: 14, padding: 6, borderBottom: on ? "2px solid #fff" : "2px solid transparent" });
    return (_jsxs("div", { style: { height: "100%", position: "relative", background: "#000" }, children: [_jsxs("div", { style: { position: "absolute", top: 8, left: 8, right: 8, zIndex: 6, display: "flex", alignItems: "center", justifyContent: "space-between", color: "#fff" }, children: [_jsxs("label", { style: { cursor: "pointer", padding: 6 }, title: "Tester une vid\u00E9o", children: [_jsx(Plus, { size: 22 }), _jsx("input", { type: "file", accept: "video/*", onChange: addLocal, style: { display: "none" } })] }), _jsxs("div", { style: { display: "flex", gap: 8 }, children: [_jsx("button", { className: "lk-btn", onClick: () => ctx.setView("community"), style: tabStyle(false), children: "Communaut\u00E9" }), _jsx("button", { className: "lk-btn", onClick: () => setTab("following"), style: tabStyle(tab === "following"), children: labels[0] }), _jsx("button", { className: "lk-btn", onClick: () => setTab("forYou"), style: tabStyle(tab === "forYou"), children: labels[1] })] }), _jsx("button", { className: "lk-btn", onClick: () => ctx.setView("search"), style: { background: "none", color: "#fff", padding: 6 }, title: t.searchTitle, children: _jsx(Search, { size: 21 }) })] }), tab === "following" && _jsx("div", { style: { position: "absolute", top: 44, left: 0, right: 0, zIndex: 4 }, children: _jsx(StoryBar, { ctx: ctx }) }), busy && _jsx("div", { style: { position: "absolute", top: 46, left: 0, right: 0, zIndex: 7 }, children: _jsx(Dots, { color: "#fff" }) }), _jsxs("div", { ref: scroller, className: "lk-scroll", style: { height: "100%", overflowY: "auto", scrollSnapType: "y mandatory" }, children: [list.length === 0 && _jsx("div", { style: { color: "#fff", textAlign: "center", padding: "90px 30px 0", fontSize: 13 }, children: tab === "following" ? (ctx.lang === "ht" ? "Abòne ak kèk kreyatè pou w wè videyo yo isit." : "Abonne-toi à des créateurs pour voir leurs vidéos ici.") : (ctx.lang === "ht" ? "Poko gen videyo. Piblye premye a avèk bouton + a." : "Aucune vidéo pour l'instant. Publie la première avec le bouton +.") }), list.map((v) => (_jsx(Slide, { ctx: ctx, v: v, active: activeId === v.id, muted: muted, setMuted: setMuted, slideRef: (el) => (refs.current[v.id] = el), following: following.includes(v.owner), onLike: (onlyAdd) => { const flip = (prev) => prev.map((x) => x.id !== v.id || (x.liked && onlyAdd) ? x : { ...x, liked: !x.liked, likes: x.likes + (x.liked ? -1 : 1) }); if (String(v.id).startsWith("local-"))
                            setLocal(flip);
                        else if (String(v.id).startsWith("sb-"))
                            setRemote(flip);
                        else
                            ctx.toggleLike(v.id, onlyAdd); }, onComments: () => setCommentsFor(v.id), onHide: () => hideVideo(v.id), onWhy: () => setWhyFor(v.id), onReport: () => setReportFor(v.id) }, v.id)))] }), whyFor && (_jsx(Modal, { theme: theme, onClose: () => setWhyFor(null), title: t.whyTitle, children: _jsxs("div", { style: { fontSize: 13, lineHeight: 1.7, color: theme.cream }, children: [{ "nouveau": "C'est une vidéo récente.", "qualité": "Les gens la regardent jusqu'au bout.", "populaire": "Elle plaît à beaucoup de monde.", "abonnement": "Tu suis ce créateur.", "intérêt": "Elle ressemble à ce que tu aimes et à tes centres d'intérêt.", "affinité": "Tu as aimé d'autres vidéos de ce créateur.", "nouveau créateur": "Nous aidons les nouveaux créateurs à se faire connaître.", "découverte": "Cette vidéo a besoin d'être découverte." }[reasons.get(whyFor)] || "Cette vidéo est dans l'ordre normal du fil.", _jsx("div", { style: { color: theme.muted, fontSize: 12, marginTop: 8 }, children: "Tu peux choisir \u00AB Pas int\u00E9ress\u00E9 \u00BB dans le menu de la vid\u00E9o pour en voir moins." })] }) })), commentsFor && commentVideo && (_jsxs(Modal, { theme: theme, onClose: () => setCommentsFor(null), title: (commentVideo.commentsArr || []).length + " " + t.comments, children: [_jsxs("div", { style: { maxHeight: 240, overflowY: "auto", marginBottom: 12 }, children: [(commentVideo.commentsArr || []).length === 0 && _jsx("div", { style: { fontSize: 12.5, color: theme.muted }, children: "\u2014" }), (commentVideo.commentsArr || []).map((c, i) => (_jsxs("div", { style: { padding: "7px 0", borderBottom: `1px solid ${theme.edge}`, display: "flex", gap: 9 }, children: [_jsx(UserAvatar, { users: ctx.users, name: c.author, size: 28, theme: theme }), _jsxs("div", { style: { minWidth: 0 }, children: [_jsx("span", { style: { fontWeight: 700, fontSize: 12 }, children: c.author }), _jsx("div", { style: { fontSize: 12.5, color: theme.cream, overflowWrap: "anywhere" }, children: c.text })] })] }, i)))] }), _jsxs("div", { style: { display: "flex", gap: 8 }, children: [_jsx("input", { value: commentText, onChange: (e) => setCommentText(e.target.value), placeholder: t.addComment, style: { flex: 1, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 9, color: theme.cream, fontSize: 12.5 } }), _jsx("button", { className: "lk-btn", onClick: () => { if (!commentText.trim())
                                    return; ctx.addComment(commentsFor, commentText.trim()); setCommentText(""); }, style: { background: theme.teal, color: "#fff", fontWeight: 700, borderRadius: 10, padding: "0 14px", fontSize: 12.5 }, children: t.send })] })] })), reportFor && (_jsx(ReportModal, { theme: theme, t: t, onClose: () => setReportFor(null), onSubmit: (reason) => { const vid = videos.find((v) => v.id === reportFor); ctx.submitReport("content", reportFor, vid?.owner, reason); setReportFor(null); } }))] }));
}
function Slide({ ctx, v, active, muted, setMuted, slideRef, following, onLike, onComments, onWhy, onReport, onHide }) {
    const { t, theme } = ctx;
    const videoRef = useRef(null);
    const tapTimer = useRef(null);
    const [paused, setPaused] = useState(false);
    const [burst, setBurst] = useState(false);
    const [saved, setSaved] = useState(savedIds.has(v.id));
    const [more, setMore] = useState(false);
    const avatar = ctx.users[v.owner]?.avatar;
    const isLocal = /^(local|sb)-/.test(String(v.id)); // pas encore de likes/commentaires serveur
    const liked = isLocal ? Boolean(v.liked) : (v.likedBy || []).includes(ctx.currentUser);
    // Temps réellement regardé : cumulé tant que la vidéo joue, envoyé quand on quitte la vidéo
    const watch = useRef({ sum: 0, last: null });
    useEffect(() => {
        const el = videoRef.current;
        if (!el || !active || !isUuid(v.id))
            return;
        watch.current = { sum: 0, last: null };
        const onTime = () => {
            const w = watch.current, t = el.currentTime;
            if (el.paused) {
                w.last = null;
                return;
            }
            if (w.last !== null) {
                let d = t - w.last;
                if (d < -0.5)
                    d = (el.duration || 0) - w.last + t; // la vidéo a bouclé
                if (d > 0 && d < 2)
                    w.sum += d;
            }
            w.last = t;
        };
        const flush = () => {
            const sum = watch.current.sum;
            watch.current = { sum: 0, last: null };
            if (sum >= 0.5 && Number.isFinite(el.duration) && el.duration > 0)
                ctx.recordView(v.id, sum, el.duration);
        };
        const onHide = () => { if (document.visibilityState === "hidden")
            flush(); };
        el.addEventListener("timeupdate", onTime);
        document.addEventListener("visibilitychange", onHide);
        return () => { el.removeEventListener("timeupdate", onTime); document.removeEventListener("visibilitychange", onHide); flush(); };
    }, [active, v.id]);
    useEffect(() => { setPaused(false); if (!active && videoRef.current)
        videoRef.current.currentTime = 0; }, [active]);
    useEffect(() => {
        const el = videoRef.current;
        if (!el)
            return;
        if (active && !paused)
            el.play().catch(() => setPaused(true));
        else
            el.pause();
    }, [active, paused]);
    const tap = () => {
        if (tapTimer.current) {
            clearTimeout(tapTimer.current);
            tapTimer.current = null;
            onLike(true);
            setBurst(true);
            setTimeout(() => setBurst(false), 700);
        }
        else {
            tapTimer.current = setTimeout(() => { tapTimer.current = null; setPaused((p) => !p); }, 250);
        }
    };
    const center = { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none" };
    return (_jsx("div", { ref: slideRef, style: { height: "100%", scrollSnapAlign: "start", scrollSnapStop: "always", display: "flex", alignItems: "center", justifyContent: "center" }, children: _jsxs("div", { style: { height: "100%", maxWidth: "100%", aspectRatio: "9 / 16", position: "relative", overflow: "hidden", background: v.hue || "#000", color: "#fff" }, children: [_jsxs("div", { onClick: tap, style: { position: "absolute", inset: 0 }, children: [v.src && v.image && _jsx("img", { src: v.src, alt: v.desc, style: { width: "100%", height: "100%", objectFit: "contain" } }), v.src && !v.image && _jsx("video", { ref: videoRef, src: v.src, muted: muted, loop: true, playsInline: true, preload: "metadata", style: { width: "100%", height: "100%", objectFit: "cover" } })] }), paused && v.src && _jsx(Play, { size: 56, fill: "#fff", style: { ...center, opacity: .7 } }), burst && _jsx(Heart, { size: 96, fill: theme.sunset, color: theme.sunset, style: { ...center, animation: "lkheart .7s ease-out forwards" } }), v.src && _jsx("button", { className: "lk-btn", onClick: () => setMuted((m) => !m), style: { position: "absolute", top: 52, right: 8, background: "rgba(0,0,0,.5)", color: "#fff", borderRadius: 10, padding: "5px 9px", fontSize: 11 }, children: muted ? "Son off" : "Son on" }), _jsxs("div", { style: { position: "absolute", left: 12, right: 64, bottom: 12, textShadow: "0 1px 4px #000" }, children: [_jsx("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: _jsxs("b", { style: { fontSize: 15 }, children: ["@", v.owner] }) }), _jsx("div", { style: { fontSize: 13, marginTop: 4 }, children: v.desc }), _jsxs("div", { style: { fontSize: 12, marginTop: 6 }, children: ["\u266B ", v.soundName || "Son orijinal · " + v.owner] })] }), _jsxs("div", { style: { position: "absolute", right: 8, bottom: 12, display: "flex", flexDirection: "column", gap: 14, alignItems: "center", fontSize: 11, fontWeight: 700, textShadow: "0 1px 4px #000" }, children: [_jsxs("div", { style: { position: "relative", marginBottom: 6 }, children: [_jsx("button", { className: "lk-btn", "aria-label": v.owner, onClick: () => { if (!isLocal) {
                                        ctx.setProfileOwner?.(v.owner);
                                        ctx.setView("profile");
                                    } }, style: { width: 46, height: 46, borderRadius: "50%", border: "2px solid #fff", background: theme.teal, color: "#fff", overflow: "hidden", padding: 0, fontWeight: 800, fontSize: 18 }, children: avatar ? _jsx("img", { src: avatar, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : v.owner[0].toUpperCase() }), !isLocal && !following && v.owner !== ctx.currentUser && _jsx("button", { className: "lk-btn", "aria-label": t.follow, onClick: () => ctx.toggleFollow(v.owner, v.id), style: { position: "absolute", bottom: -8, left: 13, width: 20, height: 20, borderRadius: "50%", background: theme.sunset, color: "#fff", padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }, children: _jsx(Plus, { size: 14 }) })] }), [[Heart, v.likes, () => onLike(false), "J'aime"],
                            !isLocal && [MessageCircle, (v.commentsArr || []).length, onComments, "Commentaires"],
                            [FolderHeart, saved ? "Enregistré" : "Garder", () => { saved ? savedIds.delete(v.id) : savedIds.add(v.id); setSaved(!saved); }, "Enregistrer"],
                            !isLocal && [Share2, v.shares || 0, async () => {
                                    const url = location.origin + location.pathname + "#video=" + v.id;
                                    try {
                                        if (navigator.share) {
                                            await navigator.share({ title: "Lakou", text: v.desc || "Regarde cette vidéo sur Lakou", url });
                                            ctx.registerShare(v.id);
                                            return;
                                        }
                                    }
                                    catch (e) {
                                        if (e && e.name === "AbortError")
                                            return;
                                    } // fenêtre fermée : rien n'est compté
                                    try {
                                        await navigator.clipboard.writeText(url);
                                        ctx.registerShare(v.id);
                                        ctx.showToast(t.linkCopied);
                                    }
                                    catch (e) {
                                        ctx.showToast(url);
                                    }
                                }, "Partager"],
                            !isLocal && [MoreVertical, "", () => setMore((x) => !x), "Plus"],
                        ].filter(Boolean).map(([Icon, count, action, label]) => (_jsxs("button", { className: "lk-btn", "aria-label": label, onClick: action, "aria-pressed": Icon === Heart ? liked : undefined, style: { background: "none", color: Icon === Heart && liked ? theme.sunset : "#fff", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, fontSize: 11, fontWeight: 700, padding: 0 }, children: [_jsx(Icon, { size: 29, fill: Icon === Heart || (Icon === FolderHeart && saved) ? "currentColor" : "none" }), count !== "" && _jsx("span", { children: count })] }, label))), more && (_jsxs("div", { style: { position: "absolute", right: 40, bottom: 0, background: "rgba(0,0,0,.8)", borderRadius: 10, padding: 6, display: "flex", gap: 6 }, children: [_jsx("button", { className: "lk-btn", onClick: () => { setMore(false); onHide?.(); }, style: { background: "none", color: "#fff", fontSize: 12, fontWeight: 700, padding: "0 6px" }, children: "Pas int\u00E9ress\u00E9" }), _jsx(IconBtn, { theme: theme, onClick: onWhy, children: _jsx(Info, { size: 18 }) }), _jsx(IconBtn, { theme: theme, onClick: onReport, children: _jsx(Flag, { size: 17 }) })] }))] })] }) }));
}
function IconBtn({ theme, onClick, children }) {
    return (_jsx("button", { className: "lk-btn", onClick: onClick, style: { background: "rgba(8,16,25,0.55)", border: `1px solid ${theme.edge}`, borderRadius: "50%", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }, children: children }));
}
/* ---------------- STORIES ---------------- */
function StoryBar({ ctx }) {
    const { t, theme, stories, currentUser } = ctx;
    const grouped = {};
    stories.forEach((s) => { if (!grouped[s.owner])
        grouped[s.owner] = []; grouped[s.owner].push(s); });
    const owners = Object.keys(grouped).sort((a, b) => grouped[b][0].createdAt - grouped[a][0].createdAt);
    return (_jsxs("div", { className: "lk-scroll", style: { display: "flex", gap: 12, padding: "6px 16px 14px", overflowX: "auto" }, children: [currentUser && (_jsxs("button", { className: "lk-btn", onClick: () => ctx.setShowStoryComposer(true), style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 5, background: "none", flexShrink: 0 }, children: [_jsx("div", { style: { width: 54, height: 54, borderRadius: "50%", border: `2px dashed ${theme.muted}`, display: "flex", alignItems: "center", justifyContent: "center", color: theme.muted }, children: _jsx(Plus, { size: 20 }) }), _jsx("span", { style: { fontSize: 10, color: theme.muted, maxWidth: 56, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: t.addStory })] })), owners.length === 0 && !currentUser && _jsx("div", { style: { fontSize: 11.5, color: theme.muted, padding: "14px 0" }, children: t.noStories }), owners.map((owner) => {
                const own = grouped[owner];
                const allSeen = currentUser ? own.every((s) => s.views.includes(currentUser)) : false;
                return (_jsxs("button", { className: "lk-btn", onClick: () => ctx.setStoryViewerOwner(owner), style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 5, background: "none", flexShrink: 0 }, children: [_jsx("div", { style: { width: 54, height: 54, borderRadius: "50%", padding: 2, background: allSeen ? theme.edge : `${theme.teal}` }, children: _jsx("div", { style: { width: "100%", height: "100%", borderRadius: "50%", background: own[0].color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 16 }, children: owner[0].toUpperCase() }) }), _jsx("span", { style: { fontSize: 10, color: theme.cream, maxWidth: 56, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: owner })] }, owner));
            })] }));
}
function StoryViewerModal({ ctx }) {
    const { t, theme, stories, storyViewerOwner } = ctx;
    const own = stories.filter((s) => s.owner === storyViewerOwner).sort((a, b) => a.createdAt - b.createdAt);
    const [idx, setIdx] = useState(0);
    const [replyText, setReplyText] = useState("");
    useEffect(() => { setIdx(0); }, [storyViewerOwner]);
    const s = own[idx];
    useEffect(() => { if (s)
        ctx.viewStory(s.id); }, [s?.id]);
    if (!s)
        return null;
    const liked = ctx.currentUser && s.likes.includes(ctx.currentUser);
    return (_jsx("div", { style: { position: "fixed", inset: 0, background: "#000", zIndex: 100, display: "flex", justifyContent: "center" }, children: _jsxs("div", { style: { width: "100%", maxWidth: 480, position: "relative", display: "flex", flexDirection: "column" }, children: [_jsx("div", { style: { display: "flex", gap: 4, padding: "10px 12px 0" }, children: own.map((_, i) => (_jsx("div", { style: { flex: 1, height: 3, borderRadius: 10, background: i <= idx ? "#fff" : "rgba(255,255,255,0.3)" } }, i))) }), _jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px" }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [_jsx("div", { style: { width: 30, height: 30, borderRadius: "50%", background: s.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 13 }, children: s.owner[0].toUpperCase() }), _jsx("span", { style: { color: "#fff", fontWeight: 700, fontSize: 13 }, children: s.owner })] }), _jsx("button", { className: "lk-btn", onClick: () => ctx.setStoryViewerOwner(null), style: { background: "none", color: "#fff" }, children: _jsx(X, { size: 20 }) })] }), _jsx("div", { onClick: (e) => {
                        const x = e.clientX;
                        const w = e.currentTarget.clientWidth;
                        if (x < w / 2)
                            setIdx((i) => Math.max(0, i - 1));
                        else if (idx < own.length - 1)
                            setIdx((i) => i + 1);
                        else
                            ctx.setStoryViewerOwner(null);
                    }, style: { flex: 1, background: s.color, display: "flex", alignItems: "center", justifyContent: "center", padding: 28, cursor: "pointer" }, children: _jsx("div", { style: { color: "#fff", fontSize: 18, fontWeight: 600, textAlign: "center", lineHeight: 1.5 }, children: s.text }) }), _jsxs("div", { style: { padding: 12, display: "flex", gap: 8, alignItems: "center" }, children: [_jsx("input", { value: replyText, onChange: (e) => setReplyText(e.target.value), placeholder: t.replyToStoryPlaceholder, style: { flex: 1, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 10, padding: "9px 14px", color: "#fff", fontSize: 12.5 } }), _jsx("button", { className: "lk-btn", onClick: () => { if (replyText.trim()) {
                                ctx.replyStory(s.id, replyText.trim());
                                setReplyText("");
                            } }, style: { background: "none", color: "#fff" }, children: _jsx(Send, { size: 19 }) }), _jsx("button", { className: "lk-btn", onClick: () => ctx.likeStory(s.id), style: { background: "none", color: liked ? theme.sunset : "#fff" }, children: _jsx(Heart, { size: 19, fill: liked ? theme.sunset : "none" }) })] }), _jsxs("div", { style: { padding: "0 14px 14px", display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.6)", fontSize: 11 }, children: [_jsx(Eye, { size: 13 }), " ", s.views.length, " ", t.storyViews, " \u00B7 ", s.likes.length, " \u2665 \u00B7 ", t.storyExpires] })] }) }));
}
function StoryComposerModal({ ctx }) {
    const { t, theme } = ctx;
    const [text, setText] = useState("");
    return (_jsxs(Modal, { theme: theme, onClose: () => ctx.setShowStoryComposer(false), title: t.addStory, children: [_jsx("textarea", { value: text, onChange: (e) => setText(e.target.value.slice(0, 200)), placeholder: t.storyPlaceholder, rows: 4, style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, fontSize: 13, resize: "none", marginBottom: 10 } }), _jsx("div", { style: { fontSize: 11, color: theme.muted, marginBottom: 12 }, children: t.storyExpires }), _jsx("button", { className: "lk-btn", onClick: () => ctx.postStory(text), disabled: !text.trim(), style: { width: "100%", background: theme.teal, color: "#fff", fontWeight: 700, padding: 12, borderRadius: 12, fontSize: 13.5, opacity: text.trim() ? 1 : 0.5 }, children: t.addStory })] }));
}
/* ---------------- PROFILE EDIT ---------------- */
function fieldStyle(theme) {
    return { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, margin: "6px 0 12px", fontSize: 13 };
}
function EditProfileModal({ ctx }) {
    const { t, theme, currentUser, users } = ctx;
    const u = users[currentUser] || {};
    const [displayName, setDisplayName] = useState(u.displayName || currentUser || "");
    const [bio, setBio] = useState(u.bio || "");
    const [location, setLocation] = useState(u.location || "");
    const [link, setLink] = useState(u.link || "");
    const [avatar, setAvatar] = useState(u.avatar || "");
    const [cover, setCover] = useState(u.cover || `${theme.teal}`);
    const coverOptions = [
        `${theme.teal}`,
        `${theme.gold}`,
        `#1B1220`,
        `#13141F`,
    ];
    const [saving, setSaving] = useState(false);
    const [imgError, setImgError] = useState("");
    const readImage = (file, setter) => {
        if (!file)
            return;
        if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
            setImgError("Choisis une image JPG, PNG ou WebP.");
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            setImgError("Image trop lourde (10 Mo maximum).");
            return;
        }
        setImgError("");
        const reader = new FileReader();
        reader.onload = () => setter(reader.result);
        reader.onerror = () => setImgError("Impossible de lire cette image.");
        reader.readAsDataURL(file);
    };
    return (_jsxs(Modal, { theme: theme, onClose: () => ctx.setShowEditProfile(false), title: t.editProfileTitle, children: [_jsx("div", { style: { height: 82, borderRadius: 12, background: coverBg(cover), marginBottom: 10, overflow: "hidden", position: "relative" }, children: _jsxs("label", { className: "lk-btn", style: { position: "absolute", right: 8, bottom: 8, background: "rgba(0,0,0,.5)", color: "#fff", borderRadius: 9, padding: "6px 9px", fontSize: 10, fontWeight: 800, cursor: "pointer" }, children: [_jsx(ImagePlus, { size: 12 }), " ", String(cover).startsWith("#") ? "Ajouter une photo de couverture" : "Changer la couverture", _jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: e => readImage(e.target.files?.[0], setCover), style: { display: "none" } })] }) }), _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }, children: [_jsx("div", { style: { width: 58, height: 58, borderRadius: "50%", background: `${theme.teal}`, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 22 }, children: avatar ? _jsx("img", { src: avatar, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : currentUser[0].toUpperCase() }), _jsxs("label", { className: "lk-btn", style: { background: theme.card, border: `1px solid ${theme.edge}`, color: theme.cream, borderRadius: 9, padding: "7px 10px", fontSize: 10.5, fontWeight: 800, cursor: "pointer" }, children: ["Photo de profil", _jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: e => readImage(e.target.files?.[0], setAvatar), style: { display: "none" } })] }), avatar && _jsx("button", { className: "lk-btn", onClick: () => setAvatar(""), style: { background: "none", color: theme.muted, fontSize: 10.5, fontWeight: 700 }, children: "Retirer" })] }), imgError && _jsx("div", { style: { color: theme.sunset, fontSize: 12, marginBottom: 10 }, children: imgError }), !String(cover).startsWith("#") && _jsx("button", { className: "lk-btn", onClick: () => setCover(theme.teal), style: { background: "none", color: theme.gold, fontSize: 11.5, fontWeight: 700, marginBottom: 10 }, children: "Retirer la photo de couverture" }), _jsx("div", { style: { display: "flex", gap: 8, marginBottom: 14 }, children: coverOptions.map((c, i) => _jsx("button", { className: "lk-btn", onClick: () => setCover(c), style: { width: 30, height: 30, borderRadius: 8, background: c, border: cover === c ? `2px solid ${theme.cream}` : "none" } }, i)) }), _jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.displayNameLabel }), _jsx("input", { value: displayName, onChange: e => setDisplayName(e.target.value), style: fieldStyle(theme) }), _jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.bioLabel }), _jsx("textarea", { value: bio, onChange: e => setBio(e.target.value.slice(0, 150)), placeholder: t.bioPlaceholder, rows: 3, style: { ...fieldStyle(theme), resize: "none" } }), _jsxs("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: [_jsx(MapPin, { size: 12 }), " ", t.locationLabel] }), _jsx("input", { value: location, onChange: e => setLocation(e.target.value), placeholder: t.locationPlaceholder, style: fieldStyle(theme) }), _jsxs("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: [_jsx(Link2, { size: 12 }), " ", t.linkLabel] }), _jsx("input", { value: link, onChange: e => setLink(e.target.value), placeholder: t.linkPlaceholder, style: fieldStyle(theme) }), _jsx("button", { className: "lk-btn", disabled: saving, onClick: async () => { setSaving(true); await ctx.updateProfile({ displayName, bio, location, link, cover, avatar }); setSaving(false); }, style: { width: "100%", background: theme.teal, color: "#fff", fontWeight: 800, padding: 12, borderRadius: 12, fontSize: 13.5, marginTop: 6 }, children: saving ? "Enregistrement…" : t.saveChanges })] }));
}
/* ---------------- SEARCH ---------------- */
function SearchView({ ctx }) {
    const { t, theme, searchQuery, setSearchQuery, videos, users } = ctx;
    const q = searchQuery.trim().toLowerCase();
    const matchUsers = q ? Object.keys(users).filter((un) => un.toLowerCase().includes(q)) : [];
    const matchVideos = q ? videos.filter((v) => v.desc.toLowerCase().includes(q)) : [];
    const matchTags = q ? Array.from(new Set(videos.flatMap((v) => v.tags || []).filter((tg) => tg.toLowerCase().includes(q)))) : [];
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700, marginBottom: 12 }, children: t.searchTitle }), _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: "4px 6px 4px 14px", marginBottom: 16 }, children: [_jsx(Search, { size: 15, color: theme.muted }), _jsx("input", { value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), placeholder: t.searchPlaceholder, autoFocus: true, style: { flex: 1, background: "none", border: "none", padding: "8px 4px", color: theme.cream, fontSize: 13 } })] }), !q && _jsx("div", { style: { fontSize: 12.5, color: theme.muted }, children: t.searchPlaceholder }), q && matchUsers.length === 0 && matchVideos.length === 0 && matchTags.length === 0 && _jsx("div", { style: { fontSize: 12.5, color: theme.muted }, children: t.noResults }), matchUsers.length > 0 && (_jsxs("div", { style: { marginBottom: 18 }, children: [_jsx("div", { style: { fontSize: 11, color: theme.muted, fontWeight: 700, marginBottom: 8 }, children: t.resultUsers }), matchUsers.map((un) => (_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${theme.edge}` }, children: [_jsx("div", { style: { width: 32, height: 32, borderRadius: "50%", background: `${theme.teal}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff" }, children: un[0].toUpperCase() }), _jsx("span", { style: { fontSize: 12.5, fontWeight: 600 }, children: un }), users[un]?.verified && _jsx(BadgeCheck, { size: 13, color: theme.teal }), ctx.currentUser && ctx.currentUser !== un && (_jsx("button", { className: "lk-btn", onClick: () => { ctx.setChatWith(un); ctx.setView("chatThread"); }, style: { marginLeft: "auto", background: "none", color: theme.gold, fontSize: 11, fontWeight: 700 }, children: t.startChat }))] }, un)))] })), matchTags.length > 0 && (_jsxs("div", { style: { marginBottom: 18 }, children: [_jsx("div", { style: { fontSize: 11, color: theme.muted, fontWeight: 700, marginBottom: 8 }, children: t.resultHashtags }), _jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: matchTags.map((tg) => _jsxs("span", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: "5px 12px", fontSize: 11.5, color: theme.gold }, children: ["#", tg] }, tg)) })] })), matchVideos.length > 0 && (_jsxs("div", { children: [_jsx("div", { style: { fontSize: 11, color: theme.muted, fontWeight: 700, marginBottom: 8 }, children: t.resultVideos }), matchVideos.map((v) => (_jsxs("div", { style: { padding: "8px 0", borderBottom: `1px solid ${theme.edge}` }, children: [_jsx("div", { style: { fontSize: 12.5, fontWeight: 600 }, children: v.owner }), _jsx("div", { style: { fontSize: 11.5, color: theme.muted }, children: v.desc })] }, v.id)))] }))] }));
}
/* ---------------- NOTIFICATIONS ---------------- */
function NotificationsView({ ctx }) {
    const { t, theme, notifications, currentUser } = ctx;
    if (!currentUser) {
        return (_jsx("div", { style: { padding: 18 }, children: _jsx("button", { className: "lk-btn", onClick: () => ctx.setView("auth"), style: { background: theme.teal, color: "#fff", fontWeight: 700, padding: "10px 18px", borderRadius: 12 }, children: t.login }) }));
    }
    const labelFor = (n) => ({
        follow: t.nfFollow, like: t.nfLike, comment: t.nfComment, mention: t.nfMention,
        message: t.nfMessage, storyLike: t.nfStoryLike, storyReply: t.nfStoryReply,
    }[n.type] || "");
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700 }, children: t.notifTitle }), notifications.length > 0 && _jsx("button", { className: "lk-btn", onClick: ctx.markAllNotifsRead, style: { background: "none", color: theme.gold, fontSize: 11.5, fontWeight: 700 }, children: t.markAllRead })] }), notifications.length === 0 && _jsx("div", { style: { fontSize: 12.5, color: theme.muted }, children: t.noNotifications }), notifications.map((n) => (_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: `1px solid ${theme.edge}`, opacity: n.read ? 0.6 : 1 }, children: [_jsx("div", { style: { width: 34, height: 34, borderRadius: "50%", background: `${theme.teal}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", flexShrink: 0 }, children: (n.from || "?")[0].toUpperCase() }), _jsxs("div", { style: { flex: 1 }, children: [_jsx("span", { style: { fontWeight: 700, fontSize: 12.5 }, children: n.from }), " ", _jsx("span", { style: { fontSize: 12.5, color: theme.cream }, children: labelFor(n) }), n.text && _jsxs("div", { style: { fontSize: 11.5, color: theme.muted, marginTop: 2 }, children: ["\u00AB ", n.text, " \u00BB"] }), _jsx("div", { style: { fontSize: 10, color: theme.muted, marginTop: 2 }, children: new Date(n.ts).toLocaleString() })] }), !n.read && _jsx("span", { style: { width: 8, height: 8, borderRadius: "50%", background: theme.teal, flexShrink: 0 } })] }, n.id)))] }));
}
/* ---------------- CHAT ---------------- */
function ChatsListView({ ctx }) {
    const { t, theme, chats, myChatIds, currentUser } = ctx;
    if (!currentUser) {
        return (_jsx("div", { style: { padding: 18 }, children: _jsx("button", { className: "lk-btn", onClick: () => ctx.setView("auth"), style: { background: theme.teal, color: "#fff", fontWeight: 700, padding: "10px 18px", borderRadius: 12 }, children: t.login }) }));
    }
    const items = myChatIds
        .map((id) => {
        const msgs = chats[id] || [];
        const other = id.split("|").find((x) => x !== currentUser);
        return { id, other, last: msgs[msgs.length - 1] };
    })
        .filter((c) => c.other)
        .sort((a, b) => (b.last?.ts || 0) - (a.last?.ts || 0));
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700, marginBottom: 14 }, children: t.chatsTitle }), items.length === 0 && _jsx("div", { style: { fontSize: 12.5, color: theme.muted }, children: t.noChats }), items.map((c) => (_jsxs("button", { className: "lk-btn", onClick: () => { ctx.setChatWith(c.other); ctx.setView("chatThread"); }, style: { width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: `1px solid ${theme.edge}`, background: "none", textAlign: "left" }, children: [_jsx("div", { style: { width: 38, height: 38, borderRadius: "50%", background: `${theme.sunset}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", flexShrink: 0 }, children: c.other[0].toUpperCase() }), _jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [_jsx("div", { style: { fontWeight: 700, fontSize: 13, color: theme.cream }, children: c.other }), _jsx("div", { style: { fontSize: 11.5, color: theme.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: c.last ? (c.last.from === currentUser ? "→ " : "") + c.last.text : t.chatEmpty })] }), _jsx(ChevronRight, { size: 15, color: theme.muted })] }, c.id)))] }));
}
function ChatThreadView({ ctx }) {
    const { t, theme, chatWith, currentUser, chats, chatIdFor } = ctx;
    const [text, setText] = useState("");
    const bottomRef = useRef(null);
    const id = currentUser && chatWith ? chatIdFor(currentUser, chatWith) : null;
    const msgs = id ? (chats[id] || []) : [];
    useEffect(() => { bottomRef.current?.scrollIntoView({ block: "end" }); }, [msgs.length]);
    if (!currentUser || !chatWith) {
        return _jsx("div", { style: { padding: 18, fontSize: 12.5, color: theme.muted }, children: t.noChats });
    }
    return (_jsxs("div", { style: { display: "flex", flexDirection: "column", minHeight: "60vh" }, children: [_jsxs("div", { style: { padding: "14px 18px 10px", borderBottom: `1px solid ${theme.edge}`, display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(UserAvatar, { users: ctx.users, name: chatWith, size: 30, theme: theme }), _jsx("span", { className: "lk-display", style: { fontWeight: 700, fontSize: 14.5 }, children: chatWith })] }), _jsxs("div", { style: { flex: 1, padding: 16, display: "flex", flexDirection: "column", gap: 8 }, children: [msgs.length === 0 && _jsx("div", { style: { fontSize: 12.5, color: theme.muted }, children: t.chatEmpty }), msgs.map((m, i) => (_jsx("div", { style: { alignSelf: m.from === currentUser ? "flex-end" : "flex-start", maxWidth: "75%" }, children: _jsx("div", { style: { background: m.from === currentUser ? theme.teal : theme.card, color: m.from === currentUser ? "#fff" : theme.cream, border: m.from === currentUser ? "none" : `1px solid ${theme.edge}`, borderRadius: 14, padding: "8px 12px", fontSize: 12.5 }, children: m.text }) }, i))), _jsx("div", { ref: bottomRef })] }), _jsxs("div", { style: { display: "flex", gap: 8, padding: 14, borderTop: `1px solid ${theme.edge}` }, children: [_jsx("input", { value: text, onChange: (e) => setText(e.target.value), placeholder: t.typeMessage, onKeyDown: (e) => { if (e.key === "Enter" && text.trim()) {
                            ctx.sendMessage(chatWith, text.trim());
                            setText("");
                        } }, style: { flex: 1, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: "9px 14px", color: theme.cream, fontSize: 12.5 } }), _jsx("button", { className: "lk-btn", onClick: () => { if (text.trim()) {
                            ctx.sendMessage(chatWith, text.trim());
                            setText("");
                        } }, style: { background: theme.teal, color: "#fff", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }, children: _jsx(Send, { size: 16 }) })] })] }));
}
function Modal({ theme, onClose, title, children }) {
    return (_jsx("div", { style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }, onClick: onClose, children: _jsxs("div", { onClick: (e) => e.stopPropagation(), style: { background: theme.bg2, borderTop: `1px solid ${theme.edge}`, borderRadius: "18px 18px 0 0", padding: 18, width: "100%", maxWidth: 480, maxHeight: "70vh", overflowY: "auto" }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }, children: [_jsx("div", { className: "lk-display", style: { fontWeight: 700, fontSize: 15, color: theme.cream }, children: title }), _jsx("button", { className: "lk-btn", onClick: onClose, style: { background: "none", color: theme.muted }, children: _jsx(X, { size: 18 }) })] }), children] }) }));
}
function ReportModal({ theme, t, onClose, onSubmit }) {
    const [reason, setReason] = useState(t.reportContent);
    return (_jsxs(Modal, { theme: theme, onClose: onClose, title: t.reportContent, children: [_jsx("textarea", { value: reason, onChange: (e) => setReason(e.target.value), rows: 3, style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, fontSize: 12.5, marginBottom: 12 } }), _jsxs("div", { style: { display: "flex", gap: 8 }, children: [_jsx("button", { className: "lk-btn", onClick: onClose, style: { flex: 1, background: theme.card, color: theme.cream, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, fontSize: 12.5 }, children: t.cancel }), _jsx("button", { className: "lk-btn", onClick: () => onSubmit(reason), style: { flex: 1, background: theme.sunset, color: "#fff", fontWeight: 700, borderRadius: 10, padding: 10, fontSize: 12.5 }, children: t.confirm })] })] }));
}
/* ---------------- DISCOVER ---------------- */
function DiscoverView({ ctx }) {
    const { t, theme, users, userOrder } = ctx;
    const [q, setQ] = useState("");
    const creators = (userOrder.length ? userOrder : Object.keys(users)).map((name) => [name, users[name]]).filter(([name, u]) => u && !u.banned)
        .filter(([name, u]) => !q.trim() || name.toLowerCase().includes(q.toLowerCase()) || (u.displayName || "").toLowerCase().includes(q.toLowerCase()));
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 21, fontWeight: 700 }, children: "D\u00E9couvrir des cr\u00E9ateurs" }), _jsx("div", { style: { fontSize: 12, color: theme.muted, margin: "3px 0 14px" }, children: "Trouve de nouveaux profils \u00E0 suivre." }), _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 7, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: "8px 10px", marginBottom: 14 }, children: [_jsx(Search, { size: 16, color: theme.muted }), _jsx("input", { value: q, onChange: e => setQ(e.target.value), placeholder: "Nom ou @nomutilisateur", style: { flex: 1, border: 0, outline: 0, background: "transparent", color: theme.cream, fontSize: 12.5 } })] }), creators.length === 0 && _jsx("div", { style: { color: theme.muted, fontSize: 12, textAlign: "center", padding: 30 }, children: "Aucun cr\u00E9ateur trouv\u00E9." }), creators.map(([name, u]) => {
                const following = (users[ctx.currentUser]?.following || []).includes(name);
                return _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 14, padding: 11, marginBottom: 8 }, children: [_jsx("div", { style: { width: 48, height: 48, borderRadius: "50%", background: `${theme.teal}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", overflow: "hidden" }, children: u.avatar ? _jsx("img", { src: u.avatar, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : name[0].toUpperCase() }), _jsxs("button", { className: "lk-btn", onClick: () => { ctx.setProfileOwner(name); ctx.setProfileTab("videos"); ctx.setView("profile"); }, style: { flex: 1, minWidth: 0, background: "none", color: theme.cream, textAlign: "left", padding: 0 }, children: [_jsxs("div", { style: { fontWeight: 800, fontSize: 13, display: "flex", alignItems: "center", gap: 4 }, children: [u.displayName || name, u.verified && _jsx(BadgeCheck, { size: 13, color: theme.teal })] }), _jsxs("div", { style: { fontSize: 10.5, color: theme.muted }, children: ["@", name] }), _jsxs("div", { style: { fontSize: 10.5, color: theme.muted, marginTop: 2 }, children: [(u.followers || []).length, " abonn\u00E9s \u00B7 ", (u.likes || 0), " J'aime"] })] }), ctx.currentUser !== name && _jsx("button", { className: "lk-btn", onClick: () => ctx.toggleFollow(name), style: { background: following ? theme.edge : theme.teal, color: following ? theme.cream : "#fff", borderRadius: 10, padding: "7px 12px", fontSize: 11, fontWeight: 800 }, children: following ? "Suivi" : "Suivre" })] }, name);
            })] }));
}
/* ---------------- UPLOAD ---------------- */
/* ---------------- CAMÉRA & SONS ---------------- */
const sessionClips = []; // publications gardées le temps de la session (sans serveur)
const MAX_SECONDS = 10; // durée maximale d'une vidéo
const BITRATE = 1400000; // environ 2 Mo pour 10 secondes
// Refuse les vidéos trop longues et réduit les fichiers lourds (la réduction prend le temps de la vidéo).
async function compressVideo(file, force) {
    if (!file.type.startsWith("video/"))
        return file;
    const v = document.createElement("video");
    v.src = URL.createObjectURL(file);
    v.playsInline = true;
    await new Promise((ok, ko) => { v.onloadedmetadata = ok; v.onerror = () => ko(new Error("Vidéo illisible.")); });
    // les enregistrements du navigateur annoncent parfois une durée infinie
    if (Number.isFinite(v.duration) && v.duration > MAX_SECONDS + 0.5)
        throw new Error(`Vidéo trop longue : ${MAX_SECONDS} secondes maximum.`);
    if (!force && file.size <= 2.5 * 1024 * 1024)
        return file;
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream)
        throw new Error("Ce téléphone ne peut pas réduire la vidéo. Choisis-en une plus légère.");
    const scale = Math.min(1, 960 / Math.max(v.videoWidth, v.videoHeight));
    const c = document.createElement("canvas");
    c.width = Math.round((v.videoWidth * scale) / 2) * 2;
    c.height = Math.round((v.videoHeight * scale) / 2) * 2;
    const g = c.getContext("2d");
    const out = c.captureStream(30);
    const audio = new AudioContext();
    const dest = audio.createMediaStreamDestination();
    audio.createMediaElementSource(v).connect(dest);
    dest.stream.getAudioTracks().forEach((t) => out.addTrack(t));
    const r = new MediaRecorder(out, { videoBitsPerSecond: BITRATE, audioBitsPerSecond: 96000 });
    const chunks = [];
    r.ondataavailable = (e) => chunks.push(e.data);
    const stopped = new Promise((ok) => (r.onstop = ok));
    await audio.resume();
    await v.play();
    r.start();
    const draw = () => { g.drawImage(v, 0, 0, c.width, c.height); if (v.ended || v.currentTime >= MAX_SECONDS) {
        if (r.state === "recording")
            r.stop();
    }
    else
        requestAnimationFrame(draw); };
    draw();
    await stopped;
    v.pause();
    audio.close();
    const type = (r.mimeType || "video/webm").split(";")[0];
    return new File(chunks, "video." + (type.includes("mp4") ? "mp4" : "webm"), { type });
}
let pendingFile = null; // fichier choisi dans la caméra, repris par l'écran de publication
let pickedSound = null;
const mySounds = [];
const favSounds = new Set();
const recentSounds = [];
function SoundSheet({ ctx, onPick, onClose }) {
    const { theme } = ctx;
    const [tab, setTab] = useState("Pour toi");
    const [q, setQ] = useState("");
    const [open, setOpen] = useState(null);
    const [, redraw] = useState(0);
    const all = [...mySounds, ...[...new Set(ctx.videos.map((v) => v.owner))].map((o) => ({ name: "Son orijinal · " + o, owner: o }))];
    const list = (tab === "Favoris" ? all.filter((s) => favSounds.has(s.name)) : tab === "Récents" ? recentSounds : all).filter((s) => s.name.toLowerCase().includes(q.toLowerCase()));
    const use = (s) => { if (!recentSounds.some((x) => x.name === s.name))
        recentSounds.unshift(s); onPick(s); };
    const btn = { background: theme.card, color: theme.cream, borderRadius: 10, padding: 10, fontWeight: 700, fontSize: 13 };
    const clips = open ? ctx.videos.filter((v) => v.owner === open.owner) : [];
    return (_jsxs("div", { className: "lk-scroll", style: { position: "fixed", left: 0, right: 0, bottom: 0, height: open ? "100%" : "62%", overflowY: "auto", background: theme.bg2, color: theme.cream, borderRadius: open ? 0 : "20px 20px 0 0", zIndex: 72, padding: 14 }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 10 }, children: [_jsx("button", { className: "lk-btn", "aria-label": "Retour", onClick: () => (open ? setOpen(null) : onClose()), style: btn, children: open ? _jsx(ArrowLeft, { size: 18 }) : _jsx(X, { size: 18 }) }), open && _jsx("button", { className: "lk-btn", "aria-label": "Partager", onClick: () => { navigator.clipboard?.writeText(open.name).catch(() => { }); ctx.showToast("Nom du son copié"); }, style: btn, children: _jsx(Share2, { size: 18 }) })] }), !open ? (_jsxs(_Fragment, { children: [_jsx("div", { style: { display: "flex", justifyContent: "space-around", marginBottom: 10 }, children: ["Pour toi", "Favoris", "Récents"].map((x) => _jsx("button", { className: "lk-btn", onClick: () => setTab(x), style: { background: "none", color: tab === x ? theme.cream : theme.muted, fontWeight: 800, paddingBottom: 6, borderBottom: tab === x ? `2px solid ${theme.teal}` : "2px solid transparent" }, children: x }, x)) }), _jsx("input", { "aria-label": "Rechercher un son", placeholder: "Rechercher un son", value: q, onChange: (e) => setQ(e.target.value), style: fieldStyle(theme) }), _jsxs("label", { style: { ...btn, display: "block", textAlign: "center", cursor: "pointer", marginBottom: 8 }, children: ["+ Ajouter un son du t\u00E9l\u00E9phone", _jsx("input", { type: "file", accept: "audio/*", style: { display: "none" }, onChange: (e) => { const f = e.target.files[0]; if (f) {
                                    mySounds.unshift({ name: f.name, owner: ctx.currentUser, url: URL.createObjectURL(f) });
                                    redraw((n) => n + 1);
                                } } })] }), !list.length && _jsx("p", { style: { color: theme.muted, fontSize: 13 }, children: "Aucun son ici pour l'instant." }), list.map((s) => (_jsxs("button", { className: "lk-btn", onClick: () => setOpen(s), style: { display: "flex", alignItems: "center", gap: 12, width: "100%", background: "none", color: theme.cream, padding: "10px 0", textAlign: "left" }, children: [_jsx("span", { style: { width: 46, height: 46, borderRadius: 10, background: theme.card, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }, children: _jsx(Music, { size: 20 }) }), _jsx("b", { style: { fontSize: 13, overflowWrap: "anywhere" }, children: s.name })] }, s.name)))] })) : (_jsxs(_Fragment, { children: [_jsxs("div", { style: { textAlign: "center" }, children: [_jsx(Music, { size: 56, color: theme.teal }), _jsx("h3", { style: { margin: "8px 0", overflowWrap: "anywhere" }, children: open.name }), _jsxs("div", { style: { fontSize: 12, color: theme.muted }, children: [clips.length, " publication(s)"] }), open.url && _jsx("audio", { controls: true, src: open.url, style: { width: "100%", marginTop: 10 } }), _jsx("button", { className: "lk-btn", onClick: () => { favSounds.has(open.name) ? favSounds.delete(open.name) : favSounds.add(open.name); redraw((n) => n + 1); }, style: { ...btn, width: "100%", marginTop: 10 }, children: favSounds.has(open.name) ? "Enregistré ✓" : "Enregistrer" })] }), _jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2, margin: "12px 0 70px" }, children: clips.map((v) => _jsx("div", { style: { aspectRatio: "3/4", background: v.hue, color: "#fff", fontSize: 10, padding: 6, overflow: "hidden" }, children: v.desc }, v.id)) }), _jsx("button", { className: "lk-btn", onClick: () => use(open), style: { position: "fixed", bottom: 12, left: 16, right: 16, background: theme.teal, color: "#fff", borderRadius: 12, padding: 14, fontWeight: 800 }, children: "Utiliser ce son" })] }))] }));
}
function CameraView({ ctx }) {
    const { theme } = ctx;
    const videoRef = useRef(null), stream = useRef(null), rec = useRef(null);
    const [facing, setFacing] = useState("user");
    const [mode, setMode] = useState("10s");
    const [ready, setReady] = useState(false);
    const [recording, setRecording] = useState(false);
    const [count, setCount] = useState(0);
    const [timer, setTimer] = useState(false);
    const [grid, setGrid] = useState(false);
    const [fx, setFx] = useState(false);
    const [sheet, setSheet] = useState(false);
    const [sound, setSound] = useState(pickedSound);
    const [text, setText] = useState("");
    useEffect(() => {
        let off = false;
        setReady(false);
        if (mode === "Texte")
            return;
        navigator.mediaDevices?.getUserMedia({ video: { facingMode: facing }, audio: true }).then((s) => {
            if (off)
                return s.getTracks().forEach((x) => x.stop());
            stream.current = s;
            if (videoRef.current)
                videoRef.current.srcObject = s;
            setReady(true);
        }).catch(() => { });
        return () => { off = true; stream.current?.getTracks().forEach((x) => x.stop()); stream.current = null; };
    }, [facing, mode === "Texte"]);
    const done = (file) => { pendingFile = file; pickedSound = sound; ctx.setView("publish"); };
    const fromCanvas = (draw) => {
        const c = document.createElement("canvas");
        c.width = 720;
        c.height = 1280;
        draw(c.getContext("2d"), c);
        c.toBlob((b) => b && done(new File([b], "photo.jpg", { type: "image/jpeg" })), "image/jpeg");
    };
    const shoot = () => {
        if (mode === "Texte")
            return text.trim() && fromCanvas((g) => { g.fillStyle = "#0D0918"; g.fillRect(0, 0, 720, 1280); g.fillStyle = "#fff"; g.font = "bold 48px sans-serif"; g.textAlign = "center"; (text.match(/.{1,24}(\s|$)|.{1,24}/g) || []).forEach((l, i) => g.fillText(l.trim(), 360, 560 + i * 64)); });
        if (!ready)
            return ctx.showToast("Caméra indisponible : utilise la galerie.");
        if (mode === "Photo")
            return fromCanvas((g, c) => { const v = videoRef.current; c.width = v.videoWidth; c.height = v.videoHeight; g.drawImage(v, 0, 0); });
        const chunks = [];
        const r = new MediaRecorder(stream.current, { videoBitsPerSecond: BITRATE });
        r.ondataavailable = (e) => chunks.push(e.data);
        r.onstop = () => { if (videoRef.current)
            done(new File(chunks, "video.webm", { type: "video/webm" })); };
        rec.current = r;
        r.start();
        setRecording(true);
        setTimeout(() => r.state === "recording" && r.stop(), MAX_SECONDS * 1000);
    };
    const press = () => {
        if (recording)
            return rec.current.stop();
        if (count)
            return;
        if (!timer)
            return shoot();
        setCount(3);
    };
    useEffect(() => {
        if (!count)
            return;
        const id = setTimeout(() => { setCount(count - 1); if (count === 1)
            shoot(); }, 1000);
        return () => clearTimeout(id);
    }, [count]);
    const round = { background: "rgba(0,0,0,.5)", color: "#fff", borderRadius: "50%", padding: 9 };
    return (_jsxs("div", { style: { position: "fixed", inset: 0, background: "#000", color: "#fff", zIndex: 70 }, children: [_jsx("video", { ref: videoRef, autoPlay: true, muted: true, playsInline: true, style: { width: "100%", height: "100%", objectFit: "cover", transform: facing === "user" ? "scaleX(-1)" : "none", filter: fx ? "brightness(1.08) saturate(1.25) contrast(.95)" : "none" } }), grid && _jsx("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", backgroundImage: "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)", backgroundSize: "33.33% 33.33%" } }), mode === "Texte" && _jsx("textarea", { "aria-label": "Ton texte", placeholder: "\u00C9cris ton texte\u2026", value: text, onChange: (e) => setText(e.target.value), style: { position: "absolute", top: "28%", left: 24, right: 24, height: 180, background: "#0D0918", color: "#fff", border: "none", borderRadius: 14, padding: 16, fontSize: 22, textAlign: "center" } }), count > 0 && _jsx("b", { style: { position: "absolute", top: "40%", left: 0, right: 0, textAlign: "center", fontSize: 90 }, children: count }), _jsx("button", { className: "lk-btn", "aria-label": "Fermer", onClick: ctx.goBack, style: { ...round, position: "absolute", top: 12, left: 12 }, children: _jsx(X, { size: 20 }) }), _jsxs("button", { className: "lk-btn", onClick: () => setSheet(true), style: { position: "absolute", top: 14, left: "20%", right: "20%", background: "rgba(0,0,0,.5)", color: "#fff", borderRadius: 20, padding: 9, fontWeight: 700, fontSize: 13, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }, children: ["\u266B ", sound ? sound.name : "Ajouter un son"] }), _jsx("div", { style: { position: "absolute", top: 12, right: 10, display: "flex", flexDirection: "column", gap: 12 }, children: [[RefreshCw, "Retourner", () => setFacing((f) => (f === "user" ? "environment" : "user")), false], [Clock3, "Minuteur 3 s", () => setTimer(!timer), timer], [LayoutGrid, "Grille", () => setGrid(!grid), grid], [Sparkles, "Effet beauté (aperçu)", () => setFx(!fx), fx]].map(([Icon, label, action, on]) => (_jsx("button", { className: "lk-btn", "aria-label": label, title: label, onClick: action, style: { ...round, color: on ? theme.gold : "#fff" }, children: _jsx(Icon, { size: 22 }) }, label))) }), _jsxs("div", { style: { position: "absolute", bottom: 14, left: 0, right: 0, textAlign: "center" }, children: [!ready && mode !== "Texte" && _jsxs("label", { style: { display: "inline-block", background: theme.teal, color: "#fff", borderRadius: 12, padding: "10px 16px", fontWeight: 800, marginBottom: 14 }, children: ["Ouvrir la cam\u00E9ra du t\u00E9l\u00E9phone", _jsx("input", { type: "file", accept: "video/*,image/*", capture: "environment", style: { display: "none" }, onChange: (e) => e.target.files[0] && done(e.target.files[0]) })] }), _jsx("div", { style: { display: "flex", justifyContent: "center", gap: 14, marginBottom: 14 }, children: ["10s", "Photo", "Texte"].map((m) => _jsx("button", { className: "lk-btn", disabled: recording, onClick: () => setMode(m), style: { background: mode === m ? "#fff" : "none", color: mode === m ? "#000" : "#fff", borderRadius: 14, padding: "4px 11px", fontWeight: 800, fontSize: 13 }, children: m }, m)) }), _jsx("button", { className: "lk-btn", "aria-label": recording ? "Arrêter" : "Capturer", onClick: press, style: { width: 72, height: 72, borderRadius: recording ? 18 : "50%", background: recording ? theme.sunset : "#fff", border: "5px solid #888" } }), _jsxs("label", { style: { position: "absolute", left: 24, bottom: 20, cursor: "pointer" }, title: "Galerie", children: [_jsx(FolderHeart, { size: 30 }), _jsx("input", { type: "file", accept: "video/*,image/*", style: { display: "none" }, onChange: (e) => e.target.files[0] && done(e.target.files[0]) })] })] }), recording && sound?.url && _jsx("audio", { autoPlay: true, src: sound.url }), sheet && _jsx(SoundSheet, { ctx: ctx, onClose: () => setSheet(false), onPick: (s) => { setSound(s); pickedSound = s; setSheet(false); } })] }));
}
/* ---------------- STUDIO & ANALYTIQUE ---------------- */
const fmtTime = (s) => {
    s = Math.round(Number(s) || 0);
    if (s < 60)
        return s + " s";
    if (s < 3600)
        return Math.floor(s / 60) + " min " + (s % 60) + " s";
    return Math.floor(s / 3600) + " h " + Math.floor((s % 3600) / 60) + " min";
};
const pct = (x) => Math.round((Number(x) || 0) * 100) + " %";
const PERIODS = [["today", "Aujourd'hui"], ["7d", "7 jours"], ["28d", "28 jours"], ["all", "Tout"]];
function StudioView({ ctx }) {
    const { theme } = ctx;
    const [period, setPeriod] = useState("7d");
    const [rows, setRows] = useState(null);
    const [error, setError] = useState("");
    const [sel, setSel] = useState(null); // vidéo ouverte
    const [series, setSeries] = useState(null);
    const online = Boolean(sbSession) && sbOnline;
    const card = { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 14, padding: 12 };
    useEffect(() => {
        if (!online)
            return;
        let off = false;
        setRows(null);
        setError("");
        sbFetch("/rest/v1/rpc/studio_overview", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ p_period: period }) })
            .then((d) => { if (!off)
            setRows(d.map((r) => ({ ...r, views: +r.views, likes: +r.likes, comments: +r.comments, shares: +r.shares, new_followers: +r.new_followers, plays: +r.plays, watch_seconds: +r.watch_seconds, avg_watch_seconds: +r.avg_watch_seconds, avg_retention: +r.avg_retention, completion_rate: +r.completion_rate, engagement_rate: +r.engagement_rate }))); })
            .catch((e) => { if (!off)
            setError(e.message); });
        return () => { off = true; };
    }, [period, online]);
    useEffect(() => {
        if (!online || !sel) {
            setSeries(null);
            return;
        }
        let off = false;
        setSeries(null);
        sbFetch("/rest/v1/rpc/studio_series", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ p_clip: sel, p_period: period }) })
            .then((d) => { if (!off)
            setSeries(d.map((x) => ({ ...x, views: +x.views, likes: +x.likes, comments: +x.comments }))); })
            .catch(() => { if (!off)
            setSeries([]); });
        return () => { off = true; };
    }, [sel, period, online]);
    const periodChips = (_jsx("div", { className: "lk-scroll", style: { display: "flex", gap: 8, overflowX: "auto", margin: "12px 0" }, children: PERIODS.map(([k, label]) => (_jsx("button", { className: "lk-btn", onClick: () => setPeriod(k), style: { background: period === k ? theme.cream : theme.card, color: period === k ? theme.bg : theme.cream, borderRadius: 18, padding: "6px 13px", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }, children: label }, k))) }));
    const stat = (label, value, sub) => (_jsxs("div", { style: card, children: [_jsx("div", { style: { fontSize: 11, color: theme.muted }, children: label }), _jsx("b", { style: { fontSize: 19 }, children: value }), sub && _jsx("div", { style: { fontSize: 10.5, color: theme.muted, marginTop: 2 }, children: sub })] }));
    if (!online) {
        return _jsx("div", { style: { padding: 20, fontSize: 13, color: theme.muted }, children: "Studio Lakou a besoin d'un compte connect\u00E9 et du serveur. Reconnecte-toi avec une connexion internet." });
    }
    if (error)
        return _jsx("div", { style: { padding: 20, color: theme.sunset, fontSize: 13 }, children: error });
    if (!rows)
        return _jsx("div", { style: { padding: 20, color: theme.muted, fontSize: 13 }, children: "Chargement des statistiques\u2026" });
    // ----- page d'une vidéo -----
    const clip = rows.find((r) => r.clip_id === sel);
    if (sel && clip) {
        const max = Math.max(1, ...(series || []).map((x) => x.views));
        return (_jsxs("div", { style: { padding: 14 }, children: [_jsx("button", { className: "lk-btn", onClick: () => setSel(null), style: { background: "none", color: theme.gold, fontWeight: 700, fontSize: 12.5, padding: 0 }, children: "\u2190 Toutes mes vid\u00E9os" }), _jsx("div", { style: { fontSize: 14, fontWeight: 800, marginTop: 8, overflowWrap: "anywhere" }, children: clip.description || "Sans description" }), _jsxs("div", { style: { fontSize: 11, color: theme.muted }, children: ["Publi\u00E9e le ", new Date(clip.created_at).toLocaleDateString("fr-FR")] }), periodChips, _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [stat("Vues valides", clip.views), stat("J'aime", clip.likes), stat("Commentaires", clip.comments), stat("Partages", clip.shares), stat("Nouveaux abonnés", clip.new_followers, "venus de cette vidéo"), stat("Temps de visionnage", fmtTime(clip.watch_seconds), "total"), stat("Durée moyenne", fmtTime(clip.avg_watch_seconds), clip.plays + " lecture(s)"), stat("Rétention moyenne", pct(clip.avg_retention), "part de la vidéo regardée"), stat("Vidéo terminée", pct(clip.completion_rate), "≥ 90 % regardé"), stat("Engagement", pct(clip.engagement_rate), "(j'aime + comm. + partages) ÷ vues")] }), _jsxs("div", { style: { ...card, marginTop: 12 }, children: [_jsx("b", { style: { fontSize: 13 }, children: "Vues dans le temps" }), !series ? _jsx("div", { style: { fontSize: 12, color: theme.muted, marginTop: 8 }, children: "Chargement\u2026" })
                            : series.every((x) => x.views === 0) ? _jsx("div", { style: { fontSize: 12, color: theme.muted, marginTop: 8 }, children: "Aucune vue sur cette p\u00E9riode." })
                                : (_jsxs(_Fragment, { children: [_jsx("div", { role: "img", "aria-label": "Vues dans le temps", style: { display: "flex", alignItems: "flex-end", gap: 2, height: 90, marginTop: 10 }, children: series.map((x, i) => _jsx("div", { title: `${new Date(x.bucket).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: period === "today" ? "2-digit" : undefined })} : ${x.views}`, style: { flex: 1, height: `${Math.max(x.views ? 6 : 2, (x.views / max) * 100)}%`, background: x.views ? theme.teal : theme.edge, borderRadius: 2 } }, i)) }), _jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 10.5, color: theme.muted, marginTop: 4 }, children: [_jsx("span", { children: new Date(series[0].bucket).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) }), _jsxs("span", { children: ["Maximum : ", max, " vue(s)"] }), _jsx("span", { children: new Date(series[series.length - 1].bucket).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) })] })] }))] })] }));
    }
    // ----- vue d'ensemble -----
    const sum = (k) => rows.reduce((a, r) => a + r[k], 0);
    const totalViews = sum("views");
    const byViews = [...rows].sort((a, b) => b.views - a.views).filter((r) => r.views > 0).slice(0, 3);
    const byFollowers = [...rows].sort((a, b) => b.new_followers - a.new_followers).filter((r) => r.new_followers > 0).slice(0, 3);
    const rowBtn = (r, value) => (_jsxs("button", { className: "lk-btn", onClick: () => setSel(r.clip_id), style: { display: "flex", justifyContent: "space-between", gap: 10, width: "100%", background: "none", color: theme.cream, textAlign: "left", padding: "9px 0", borderTop: `1px solid ${theme.edge}`, fontSize: 12.5 }, children: [_jsx("span", { style: { overflowWrap: "anywhere" }, children: r.description || "Sans description" }), _jsx("b", { style: { whiteSpace: "nowrap" }, children: value })] }, r.clip_id));
    return (_jsxs("div", { style: { padding: 14 }, children: [periodChips, rows.length === 0 ? (_jsx("div", { style: { ...card, fontSize: 13, color: theme.muted }, children: "Tu n'as pas encore publi\u00E9 de vid\u00E9o. Publie la premi\u00E8re avec le bouton + pour voir tes statistiques ici." })) : (_jsxs(_Fragment, { children: [_jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [stat("Vues valides", totalViews), stat("Nouveaux abonnés", sum("new_followers"), "attribués à une vidéo"), stat("J'aime", sum("likes")), stat("Commentaires", sum("comments")), stat("Temps de visionnage", fmtTime(sum("watch_seconds"))), stat("Engagement", pct((sum("likes") + sum("comments") + sum("shares")) / Math.max(totalViews, 1)))] }), _jsxs("div", { style: { ...card, marginTop: 12 }, children: [_jsx("b", { style: { fontSize: 13 }, children: "Meilleures vid\u00E9os" }), byViews.length ? byViews.map((r) => rowBtn(r, r.views + " vues")) : _jsx("div", { style: { fontSize: 12, color: theme.muted, marginTop: 6 }, children: "Pas encore de vue sur cette p\u00E9riode." })] }), _jsxs("div", { style: { ...card, marginTop: 12 }, children: [_jsx("b", { style: { fontSize: 13 }, children: "Vid\u00E9os qui am\u00E8nent des abonn\u00E9s" }), byFollowers.length ? byFollowers.map((r) => rowBtn(r, "+" + r.new_followers)) : _jsx("div", { style: { fontSize: 12, color: theme.muted, marginTop: 6 }, children: "Aucun abonn\u00E9 n'est encore venu d'une de tes vid\u00E9os." })] }), _jsxs("div", { style: { ...card, marginTop: 12 }, children: [_jsxs("b", { style: { fontSize: 13 }, children: ["Toutes mes vid\u00E9os (", rows.length, ")"] }), rows.map((r) => rowBtn(r, r.views + " vues"))] }), _jsx("div", { style: { fontSize: 10.5, color: theme.muted, marginTop: 12, lineHeight: 1.5 }, children: "Une vue est compt\u00E9e apr\u00E8s au moins 3 secondes de lecture, une fois par personne et par jour. Un abonn\u00E9 est attribu\u00E9 \u00E0 une vid\u00E9o seulement s'il l'a regard\u00E9e puis s'est abonn\u00E9 depuis cette vid\u00E9o. Les j'aime et abonnements d'avant le 19 d\u00E9cembre n'ont pas de date pr\u00E9cise." })] }))] }));
}
function UploadView({ ctx }) {
    const { t, theme } = ctx;
    const [desc, setDesc] = useState("");
    const [file, setFile] = useState(pendingFile);
    useEffect(() => { pendingFile = null; }, []);
    const [showEditor, setShowEditor] = useState(false);
    const [showAI, setShowAI] = useState(false);
    if (!ctx.currentUser) {
        return (_jsxs("div", { style: { padding: 24, textAlign: "center" }, children: [_jsx(Lock, { size: 28, color: theme.muted, style: { marginBottom: 10 } }), _jsx("div", { style: { color: theme.muted, fontSize: 13, marginBottom: 14 }, children: t.needAccount }), _jsx("button", { className: "lk-btn", onClick: () => ctx.setView("auth"), style: { background: theme.teal, color: "#fff", fontWeight: 700, padding: "10px 20px", borderRadius: 12 }, children: t.login })] }));
    }
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700, marginBottom: 14 }, children: t.uploadTitle }), _jsx("label", { style: { display: "block", fontSize: 11, color: theme.muted, fontWeight: 700, marginBottom: 6 }, children: t.chooseFile }), file && _jsxs("div", { style: { fontSize: 12, color: theme.gold, marginBottom: 8, overflowWrap: "anywhere" }, children: ["Fichier choisi : ", file.name, " (", (file.size / 1048576).toFixed(1), " Mo)"] }), _jsx("div", { style: { border: `1.5px dashed ${theme.edge}`, borderRadius: 12, padding: 14, marginBottom: 10 }, children: _jsx("input", { type: "file", accept: "video/*", onChange: (e) => setFile(e.target.files[0]), style: { fontSize: 12, color: theme.muted, width: "100%" } }) }), _jsxs("button", { className: "lk-btn", onClick: () => setShowEditor(true), style: { display: "flex", alignItems: "center", gap: 6, background: "none", border: `1px solid ${theme.edge}`, color: theme.cream, borderRadius: 10, padding: "8px 12px", fontSize: 12, marginBottom: 14 }, children: [_jsx(Scissors, { size: 14 }), " ", t.editorTitle] }), _jsx("label", { style: { display: "block", fontSize: 11, color: theme.muted, fontWeight: 700, marginBottom: 6 }, children: t.uploadDesc }), _jsx("textarea", { value: desc, onChange: (e) => setDesc(e.target.value), rows: 3, style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 10, color: theme.cream, fontSize: 13, marginBottom: 10, fontFamily: "inherit" } }), ctx.uploadError && _jsx("div", { role: "alert", style: { background: `${theme.sunset}22`, border: `1px solid ${theme.sunset}`, color: theme.cream, borderRadius: 10, padding: 10, fontSize: 12.5, marginBottom: 10 }, children: ctx.uploadError }), _jsx("button", { className: "lk-btn", disabled: ctx.uploading, onClick: () => ctx.handleUpload(desc, file), style: { width: "100%", background: theme.teal, color: "#fff", fontWeight: 700, padding: 12, borderRadius: 12, fontSize: 13.5, opacity: ctx.uploading ? 0.6 : 1 }, children: ctx.uploading ? "Envoi en cours…" : ctx.lang === "ht" ? "Pibliye" : "Publier" }), !SB_ON && _jsx("div", { style: { fontSize: 11, color: theme.muted, textAlign: "center", marginTop: 10 }, children: "Sans serveur : la publication reste sur cet appareil et dispara\u00EEt \u00E0 la relance." }), _jsx("div", { style: { fontSize: 11, color: theme.muted, textAlign: "center", marginTop: 6 }, children: "La mon\u00E9tisation est d\u00E9sactiv\u00E9e tant qu'aucun revenu publicitaire r\u00E9el n'est disponible." }), showEditor && _jsx(EditorModal, { t: t, theme: theme, onClose: () => setShowEditor(false) }), showAI && _jsx(AIToolsModal, { t: t, theme: theme, desc: desc, onUse: (v) => setDesc(v), onClose: () => setShowAI(false) })] }));
}
function EditorModal({ t, theme, onClose }) {
    const [trim, setTrim] = useState(50);
    const [speed, setSpeed] = useState(1);
    const [filter, setFilter] = useState("none");
    const filters = ["none", "warm", "cool", "mono", "vivid"];
    return (_jsxs(Modal, { theme: theme, onClose: onClose, title: t.editorTitle, children: [_jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.gold}55`, borderRadius: 10, padding: 10, fontSize: 11.5, color: theme.gold, marginBottom: 14, display: "flex", gap: 8, alignItems: "flex-start" }, children: [_jsx(Info, { size: 14, style: { flexShrink: 0, marginTop: 1 } }), " ", t.editorDemoNote] }), _jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.editorTrim }), _jsx("input", { type: "range", min: "0", max: "100", value: trim, onChange: (e) => setTrim(e.target.value), style: { width: "100%", margin: "8px 0 16px", accentColor: theme.teal } }), _jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.editorText }), _jsx("input", { placeholder: "Text overlay", style: { width: "100%", background: theme.bg2, border: `1px solid ${theme.edge}`, borderRadius: 8, padding: 8, color: theme.cream, margin: "8px 0 16px", fontSize: 12.5 } }), _jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.editorFilter }), _jsx("div", { style: { display: "flex", gap: 8, margin: "8px 0 16px", flexWrap: "wrap" }, children: filters.map((f) => (_jsx("button", { className: "lk-btn", onClick: () => setFilter(f), style: { background: filter === f ? theme.teal : theme.card, color: filter === f ? "#fff" : theme.cream, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: "5px 12px", fontSize: 11 }, children: f }, f))) }), _jsxs("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: [t.editorSpeed, ": ", speed, "x"] }), _jsx("input", { type: "range", min: "0.5", max: "2", step: "0.25", value: speed, onChange: (e) => setSpeed(e.target.value), style: { width: "100%", margin: "8px 0 16px", accentColor: theme.teal } }), _jsx("button", { className: "lk-btn", onClick: onClose, style: { width: "100%", background: theme.teal, color: "#fff", fontWeight: 700, padding: 11, borderRadius: 10, fontSize: 13 }, children: t.editorApply })] }));
}
function AIToolsModal({ t, theme, desc, onUse, onClose }) {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");
    async function generate() {
        setLoading(true);
        setError("");
        setResult(null);
        try {
            const prompt = `You are helping a short-video creator on a platform called Lakou. Their draft description is: "${desc || "(empty)"}". Respond ONLY with strict JSON, no markdown fences, with keys: caption (a punchy 1-sentence caption, under 20 words), hashtags (array of 5 short hashtags without #), title (a short catchy title under 8 words), tip (one concrete, specific retention tip for this video, under 25 words). Keep everything in the same language as the draft description, or English if empty.`;
            const text = await callClaude(prompt);
            const clean = text.replace(/```json|```/g, "").trim();
            const parsed = JSON.parse(clean);
            setResult(parsed);
        }
        catch (e) {
            setError(t.aiError);
        }
        finally {
            setLoading(false);
        }
    }
    return (_jsxs(Modal, { theme: theme, onClose: onClose, title: t.aiToolsTitle, children: [!result && !loading && (_jsxs("button", { className: "lk-btn", onClick: generate, style: { width: "100%", background: theme.gold, color: "#fff", fontWeight: 700, padding: 11, borderRadius: 10, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }, children: [_jsx(Sparkles, { size: 15 }), " ", t.aiGenerate] })), loading && _jsx("div", { style: { textAlign: "center", color: theme.muted, fontSize: 12.5, padding: 20 }, children: t.aiLoading }), error && _jsx("div", { style: { color: theme.sunset, fontSize: 12.5 }, children: error }), result && (_jsxs("div", { children: [_jsx(AIRow, { theme: theme, label: t.aiTitle2, value: result.title, onUse: () => onUse(result.title), useLabel: t.useSuggestion }), _jsx(AIRow, { theme: theme, label: t.aiCaption, value: result.caption, onUse: () => onUse(result.caption), useLabel: t.useSuggestion }), _jsx(AIRow, { theme: theme, label: t.aiHashtags, value: (result.hashtags || []).map((h) => "#" + h).join(" "), onUse: () => onUse(((desc || "") + " " + (result.hashtags || []).map((h) => "#" + h).join(" ")).trim()), useLabel: t.useSuggestion }), _jsxs("div", { style: { marginTop: 4 }, children: [_jsx("div", { style: { fontSize: 10.5, color: theme.muted, fontWeight: 700 }, children: t.aiTips }), _jsx("div", { style: { fontSize: 12.5, color: theme.cream, marginTop: 4 }, children: result.tip })] })] }))] }));
}
function AIRow({ theme, label, value, onUse, useLabel }) {
    return (_jsxs("div", { style: { marginBottom: 12, borderBottom: `1px solid ${theme.edge}`, paddingBottom: 10 }, children: [_jsx("div", { style: { fontSize: 10.5, color: theme.muted, fontWeight: 700 }, children: label }), _jsx("div", { style: { fontSize: 12.5, color: theme.cream, margin: "4px 0 6px" }, children: value }), _jsx("button", { className: "lk-btn", onClick: onUse, style: { background: "none", border: `1px solid ${theme.teal}`, color: theme.gold, borderRadius: 10, padding: "3px 10px", fontSize: 11, fontWeight: 700 }, children: useLabel })] }));
}
/* ---------------- WALLET ---------------- */
function WalletView({ ctx }) {
    const { t, theme, myPending, myAvailable, myTotalRevenue, myWallet, requestWithdrawal } = ctx;
    const [amount, setAmount] = useState("");
    if (!ctx.currentUser)
        return (_jsxs("div", { style: { padding: 28, textAlign: "center" }, children: [_jsx(Wallet, { size: 32, color: theme.muted, style: { marginBottom: 10 } }), _jsx("div", { style: { color: theme.muted, fontSize: 13, marginBottom: 14 }, children: t.needAccount }), _jsx("button", { className: "lk-btn", onClick: () => ctx.setView("auth"), style: { background: theme.teal, color: "#fff", fontWeight: 800, padding: "11px 20px", borderRadius: 12 }, children: t.login })] }));
    const card = (label, value, icon) => (_jsxs("div", { style: { flex: 1, minWidth: 0, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 15, padding: 13 }, children: [_jsxs("div", { style: { color: theme.muted, display: "flex", alignItems: "center", gap: 6, fontSize: 10.5, fontWeight: 700 }, children: [icon, label] }), _jsx("div", { className: "lk-mono", style: { fontSize: 20, fontWeight: 800, marginTop: 7 }, children: fmtMoney2(value) })] }));
    const txs = myWallet.transactions || [];
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 21, fontWeight: 700, textAlign: "center", marginBottom: 16 }, children: "Portefeuille" }), _jsxs("div", { style: { display: "flex", gap: 8, marginBottom: 12 }, children: [card("Revenus totaux", myTotalRevenue, _jsx(CircleDollarSign, { size: 14 })), card("En attente", myPending, _jsx(Clock3, { size: 14 }))] }), _jsx("div", { style: { display: "flex", gap: 8, marginBottom: 14 }, children: card("Disponibles", myAvailable, _jsx(CheckCircle2, { size: 14 })) }), _jsxs("div", { style: { background: `${theme.card}`, border: `1px solid ${theme.teal}55`, borderRadius: 16, padding: 15, marginBottom: 16 }, children: [_jsx("div", { style: { fontSize: 11, color: theme.muted, marginBottom: 7 }, children: "Montant disponible pour retrait" }), _jsx("div", { className: "lk-mono", style: { fontSize: 28, fontWeight: 800, color: theme.gold }, children: fmtMoney2(myAvailable) }), _jsxs("div", { style: { display: "flex", gap: 7, marginTop: 12 }, children: [_jsx("input", { type: "number", min: "0", step: "0.01", value: amount, onChange: (e) => setAmount(e.target.value), placeholder: "Montant", style: { flex: 1, background: theme.bg2, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 9, color: theme.cream } }), _jsx("button", { className: "lk-btn", onClick: () => { requestWithdrawal(amount); setAmount(""); }, style: { background: theme.teal, color: "#fff", borderRadius: 10, padding: "0 13px", fontWeight: 800 }, children: "Retirer" })] })] }), _jsx("div", { style: { fontSize: 13, fontWeight: 800, marginBottom: 8 }, children: "Historique des transactions" }), txs.length === 0 && _jsx("div", { style: { color: theme.muted, fontSize: 12, padding: "14px 0" }, children: "Aucune transaction pour le moment." }), txs.map((tx) => (_jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 13, padding: 11, marginBottom: 8 }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [_jsxs("div", { children: [_jsx("div", { style: { fontSize: 12.5, fontWeight: 800 }, children: tx.type }), _jsxs("div", { style: { fontSize: 10.5, color: theme.muted }, children: [new Date(tx.date).toLocaleDateString("fr-FR"), " \u00B7 ", tx.status] })] }), _jsx("div", { className: "lk-mono", style: { fontSize: 13, fontWeight: 800, color: theme.gold }, children: fmtMoney2(tx.amount) })] }), _jsxs("div", { style: { marginTop: 7, fontSize: 10.5, color: theme.muted }, children: ["Tu recevras : ", _jsx("b", { style: { color: theme.cream }, children: fmtMoney2(tx.amount) }), " \u00B7 Paiement estim\u00E9 : ", new Date(tx.estimatedDate || tx.date).toLocaleDateString("fr-FR")] })] }, tx.id)))] }));
}
function ProfileView({ ctx }) {
    const pullRef = useRef(null);
    const scrollBox = useRef(null);
    useEffect(() => { scrollBox.current = pullRef.current?.parentElement || null; }, []);
    const [busy] = usePull(scrollBox, ctx.reloadData);
    const { t, theme, lang } = ctx;
    const cu = ctx.currentUser;
    const owner = ctx.profileOwner || cu;
    const u = owner ? ctx.users[owner] : null;
    const isOwn = owner === cu;
    const ownerVideos = owner ? ctx.videos.filter(v => v.owner === owner) : [];
    const ownerViews = ownerVideos.reduce((s, v) => s + v.views, 0);
    const level = owner ? getLevelInfo(ownerViews) : null;
    const [shareMsg, setShareMsg] = useState("");
    const tabs = [
        ["videos", "Vidéos"], ["private", "Vidéos privées"], ["favorites", "Favoris"], ["collections", "Collections"], ["reposts", "Reposts"]
    ];
    const friends = cu && u ? (u.followers || []).filter((x) => (u.following || []).includes(x)) : [];
    const avatar = u?.avatar;
    const avatarBox = (name, size = 76) => (_jsx("div", { style: { width: size, height: size, borderRadius: "50%", background: `${theme.teal}`, border: `3px solid ${theme.bg2}`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", fontWeight: 900, fontSize: size / 2.6, color: "#fff", flexShrink: 0 }, children: avatar ? _jsx("img", { src: avatar, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : (name || "?")[0].toUpperCase() }));
    if (!owner)
        return (_jsxs("div", { style: { padding: 28, textAlign: "center" }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 22, fontWeight: 700, marginTop: 10 }, children: "Ton profil Lakou" }), _jsx("div", { style: { fontSize: 12, color: theme.muted, margin: "6px 0 16px" }, children: "Connecte-toi pour acc\u00E9der \u00E0 ton profil." }), [["google", "Continuer avec Google"], ["email", "Continuer avec Email"]].map(([key, label]) => _jsx("button", { className: "lk-btn", onClick: () => { authStart = key; ctx.setView("auth"); }, style: { display: "block", width: "100%", marginBottom: 10, background: theme.card, color: theme.cream, border: `1px solid ${theme.edge}`, padding: 13, borderRadius: 12, fontWeight: 800 }, children: label }, key))] }));
    const pill = { background: "none", border: `1px solid ${theme.edge}`, color: theme.cream, borderRadius: 18, padding: "8px 13px", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" };
    const stat = (n, label, tabKey) => (_jsxs("button", { className: "lk-btn", onClick: () => { if (!tabKey)
            return; ctx.setConnectionsTab(tabKey); ctx.setView("connections"); }, style: { background: "none", color: theme.cream, textAlign: "left", padding: 0 }, children: [_jsx("b", { style: { fontSize: 17 }, children: n.toLocaleString() }), _jsx("span", { style: { display: "block", fontSize: 12, color: theme.muted }, children: label })] }));
    const icons = { videos: Play, private: Lock, favorites: FolderHeart, collections: Heart };
    return (_jsxs("div", { ref: pullRef, children: [busy && _jsx("div", { style: { position: "absolute", top: 60, left: 0, right: 0, zIndex: 6 }, children: _jsx(Dots, { color: "#fff" }) }), _jsxs("div", { style: { height: 180, position: "relative", background: coverBg(u?.cover || theme.teal) }, children: [!isOwn && _jsx("button", { className: "lk-btn", "aria-label": "Retour", onClick: ctx.goBack, style: { position: "absolute", left: 12, top: 12, background: "rgba(0,0,0,.45)", color: "#fff", borderRadius: "50%", padding: 8 }, children: _jsx(ArrowLeft, { size: 16 }) }), isOwn && _jsx("button", { className: "lk-btn", "aria-label": "Modifier le profil", onClick: () => ctx.setShowEditProfile(true), style: { position: "absolute", left: 12, top: 12, background: "rgba(0,0,0,.45)", color: "#fff", borderRadius: "50%", padding: 8 }, children: _jsx(Pencil, { size: 16 }) })] }), _jsxs("div", { style: { padding: "12px 16px" }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 12 }, children: [_jsxs("div", { style: { minWidth: 0 }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, fontSize: 22, fontWeight: 800 }, children: [u?.displayName || owner, u?.verified && _jsx(BadgeCheck, { size: 18, color: theme.teal })] }), _jsxs("div", { style: { fontSize: 12.5, color: theme.muted }, children: ["@", owner] }), _jsxs("div", { style: { display: "flex", gap: 24, marginTop: 14 }, children: [stat((u?.following || []).length, "Suivis", "following"), stat((u?.followers || []).length, "Followers", "followers"), stat(ownerVideos.reduce((a, v) => a + (v.likes || 0), 0), "J'aime")] })] }), avatarBox(owner, 84)] }), _jsx("div", { style: { fontSize: 13, marginTop: 14, whiteSpace: "pre-line" }, children: u?.bio || t.noBio }), !isOwn && _jsx("div", { style: { marginTop: 14 }, children: _jsx("button", { className: "lk-btn", onClick: () => ctx.toggleFollow(owner), style: { ...pill, background: theme.teal, color: "#fff" }, children: (ctx.users[cu]?.following || []).includes(owner) ? t.unfollow : t.follow }) })] }), _jsx("div", { style: { display: "flex", borderBottom: `1px solid ${theme.edge}` }, children: tabs.filter(([key]) => key !== "reposts").map(([key, label]) => {
                    const Icon = icons[key];
                    const on = ctx.profileTab === key;
                    return (_jsx("button", { className: "lk-btn", "aria-label": label, title: label, onClick: () => ctx.setProfileTab(key), style: { flex: 1, padding: "11px 0", background: "none", color: on ? theme.cream : theme.muted, borderBottom: on ? `2px solid ${theme.cream}` : "2px solid transparent" }, children: _jsx(Icon, { size: 20 }) }, key));
                }) }), _jsxs("div", { style: { padding: ctx.profileTab === "videos" ? 0 : 14 }, children: [ctx.profileTab === "videos" && _jsx(ProfileVideoGrid, { videos: ownerVideos, theme: theme, t: t }), ctx.profileTab === "private" && _jsx(EmptyProfileTab, { theme: theme, text: "Tes vid\u00E9os priv\u00E9es appara\u00EEtront ici.", icon: _jsx(Lock, { size: 22 }) }), ctx.profileTab === "favorites" && isOwn && ctx.videos.some((v) => savedIds.has(v.id)) && _jsx(ProfileVideoGrid, { videos: ctx.videos.filter((v) => savedIds.has(v.id)), theme: theme, t: t }), ctx.profileTab === "favorites" && !(isOwn && ctx.videos.some((v) => savedIds.has(v.id))) && _jsx(EmptyProfileTab, { theme: theme, text: "Tes vid\u00E9os favorites appara\u00EEtront ici.", icon: _jsx(Heart, { size: 22 }) }), ctx.profileTab === "collections" && (isOwn ? _jsx(CollectionsView, { ctx: ctx }) : _jsx(EmptyProfileTab, { theme: theme, text: "Collections publiques du cr\u00E9ateur.", icon: _jsx(FolderHeart, { size: 22 }) })), ctx.profileTab === "reposts" && _jsx(EmptyProfileTab, { theme: theme, text: "Tes reposts appara\u00EEtront ici.", icon: _jsx(Share2, { size: 22 }) })] })] }));
}
function ProfileVideoGrid({ videos, theme, t }) {
    if (!videos.length)
        return _jsx(EmptyProfileTab, { theme: theme, text: t.noVideos, icon: _jsx(Play, { size: 22 }) });
    return (_jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2 }, children: videos.map((v) => (_jsxs("div", { style: { aspectRatio: "3/4", background: v.hue, position: "relative", color: "#fff", overflow: "hidden" }, children: [_jsx("div", { style: { padding: 8, fontSize: 11 }, children: v.desc.slice(0, 50) }), _jsxs("div", { style: { position: "absolute", bottom: 6, left: 6, display: "flex", alignItems: "center", gap: 3, fontSize: 12, fontWeight: 700 }, children: [_jsx(Play, { size: 12 }), v.views.toLocaleString()] })] }, v.id))) }));
}
function EmptyProfileTab({ theme, text, icon }) {
    return _jsxs("div", { style: { padding: "42px 15px", textAlign: "center", color: theme.muted }, children: [_jsx("div", { style: { display: "flex", justifyContent: "center", marginBottom: 8 }, children: icon }), _jsx("div", { style: { fontSize: 12 }, children: text })] });
}
function HubGrid({ ctx }) {
    const { t, theme } = ctx;
    const items = [
        { key: "dashboard", icon: _jsx(Target, { size: 18 }), label: t.dashTitle },
        { key: "missions", icon: _jsx(Award, { size: 18 }), label: t.missionsTitle },
        { key: "trending", icon: _jsx(TrendingUp, { size: 18 }), label: t.trendingTitle },
        { key: "topcreators", icon: _jsx(Users2Icon, {}), label: t.topTitle },
        { key: "collections", icon: _jsx(FolderHeart, { size: 18 }), label: t.collectionsTitle },
        { key: "academy", icon: _jsx(GraduationCap, { size: 18 }), label: t.academyTitle },
        { key: "community", icon: _jsx(UsersIcon, { size: 18 }), label: t.communityTitle },
        { key: "live", icon: _jsx(Radio, { size: 18 }), label: t.liveTitle },
    ];
    return (_jsxs("div", { children: [_jsx("div", { style: { marginBottom: 8, fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.moreHubTitle }), _jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 6 }, children: items.map((it) => (_jsxs("button", { className: "lk-btn", onClick: () => ctx.setView(it.key), style: { display: "flex", alignItems: "center", gap: 8, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: "12px 10px", color: theme.cream, fontSize: 12, textAlign: "left" }, children: [_jsx("span", { style: { color: theme.gold }, children: it.icon }), " ", it.label, " ", _jsx(ChevronRight, { size: 13, style: { marginLeft: "auto", color: theme.muted } })] }, it.key))) })] }));
}
function Users2Icon() { return _jsx(UsersIcon, { size: 18 }); }
/* ---------------- DASHBOARD ---------------- */
function DashboardView({ ctx }) {
    const { t, theme, myVideos, myTotalViews } = ctx;
    const totalLikes = myVideos.reduce((s, v) => s + v.likes, 0);
    const totalComments = myVideos.reduce((s, v) => s + (v.commentsArr || []).length, 0);
    const totalShares = myVideos.reduce((s, v) => s + (v.shares || 0), 0);
    const watchMinutes = Math.round((myTotalViews * 27) / 60);
    const avgRetention = myVideos.length ? Math.round(myVideos.reduce((s, v) => s + (40 + (seedHash(v.id) % 45)), 0) / myVideos.length) : 0;
    const followers = (ctx.users[ctx.currentUser]?.followers || []).length;
    const revenue = myVideos.reduce((s, v) => s + (v.monetizationDisabled ? 0 : v.views * RATE_PER_VIEW), 0);
    const history = myVideos.slice(0, 6).reverse().map((v, i) => ({ label: "V" + (i + 1), val: +(v.views * RATE_PER_VIEW).toFixed(3) }));
    const maxHist = Math.max(0.001, ...history.map((h) => h.val));
    if (!ctx.currentUser)
        return _jsx(LockedPanel, { ctx: ctx });
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700, marginBottom: 14 }, children: t.dashTitle }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }, children: [_jsx(Stat, { theme: theme, label: t.totalViews, value: myTotalViews.toLocaleString() }), _jsx(Stat, { theme: theme, label: t.statRevenue, value: fmtMoney2(revenue) }), _jsx(Stat, { theme: theme, label: t.statWatchTime, value: watchMinutes.toLocaleString() + " " + t.minutes }), _jsx(Stat, { theme: theme, label: t.statRetention, value: avgRetention + "%" }), _jsx(Stat, { theme: theme, label: t.statComments, value: totalComments }), _jsx(Stat, { theme: theme, label: t.statShares, value: totalShares }), _jsx(Stat, { theme: theme, label: t.statFollowers, value: followers }), _jsx(Stat, { theme: theme, label: t.like, value: totalLikes })] }), _jsx("div", { style: { fontSize: 12.5, fontWeight: 700, margin: "16px 0 8px" }, children: t.statRevenueHistory }), _jsxs("div", { style: { display: "flex", alignItems: "flex-end", gap: 8, height: 90, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 10 }, children: [history.length === 0 && _jsx("div", { style: { fontSize: 11.5, color: theme.muted }, children: t.noVideos }), history.map((h, i) => (_jsxs("div", { style: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }, children: [_jsx("div", { style: { width: "100%", height: Math.max(4, (h.val / maxHist) * 60), background: `${theme.gold}`, borderRadius: 4 } }), _jsx("span", { style: { fontSize: 8.5, color: theme.muted }, children: h.label })] }, i)))] }), _jsx("div", { style: { fontSize: 12.5, fontWeight: 700, margin: "18px 0 8px" }, children: t.analyticsTitle }), myVideos.map((v) => {
                const h = seedHash(v.id);
                const start = 55 + (h % 35);
                const complete = Math.max(10, start - 10 - (h % 30));
                const dropoff = 3 + (h % 12);
                const rewatch = h % 40;
                const sources = ["Feed", "Discover", "Share", "Profile"];
                const source = sources[h % sources.length];
                return (_jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 12, marginBottom: 8 }, children: [_jsx("div", { style: { fontSize: 12, fontWeight: 700, marginBottom: 6 }, children: v.desc.slice(0, 30) }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, fontSize: 10.5, color: theme.muted }, children: [_jsxs("div", { children: [t.startRate, ": ", _jsxs("b", { style: { color: theme.cream }, children: [start, "%"] })] }), _jsxs("div", { children: [t.completionRate, ": ", _jsxs("b", { style: { color: theme.cream }, children: [complete, "%"] })] }), _jsxs("div", { children: [t.dropoff, ": ", _jsxs("b", { style: { color: theme.cream }, children: [dropoff, t.atSecond] })] }), _jsxs("div", { children: [t.rewatch, ": ", _jsx("b", { style: { color: theme.cream }, children: rewatch })] }), _jsxs("div", { style: { gridColumn: "1 / -1" }, children: [t.trafficSource, ": ", _jsx("b", { style: { color: theme.cream }, children: source })] })] })] }, v.id));
            })] }));
}
function Stat({ theme, label, value }) {
    return (_jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 12 }, children: [_jsx("div", { style: { fontSize: 9.5, color: theme.muted, fontWeight: 700 }, children: label }), _jsx("div", { className: "lk-mono", style: { fontSize: 17, fontWeight: 700, color: theme.gold, marginTop: 4 }, children: value })] }));
}
function LockedPanel({ ctx }) {
    const { t, theme } = ctx;
    return (_jsxs("div", { style: { padding: 24, textAlign: "center" }, children: [_jsx(Lock, { size: 28, color: theme.muted, style: { marginBottom: 10 } }), _jsx("div", { style: { color: theme.muted, fontSize: 13, marginBottom: 14 }, children: t.needAccount }), _jsx("button", { className: "lk-btn", onClick: () => ctx.setView("auth"), style: { background: theme.teal, color: "#fff", fontWeight: 700, padding: "10px 20px", borderRadius: 12 }, children: t.login })] }));
}
/* ---------------- MISSIONS ---------------- */
function MissionsView({ ctx }) {
    const { t, theme, myVideos, currentUser, users } = ctx;
    if (!currentUser)
        return _jsx(LockedPanel, { ctx: ctx });
    const u = users[currentUser];
    const todayCount = myVideos.filter((v) => new Date(v.uploadedAt).toDateString() === new Date().toDateString()).length;
    const totalComments = myVideos.reduce((s, v) => s + (v.commentsArr || []).length, 0);
    const followers = (u?.followers || []).length;
    const missions = [
        { id: "post2", label: t.missionPost2, progress: todayCount, target: 2 },
        { id: "views500", label: t.missionReachViews, progress: ctx.myTotalViews, target: 500 },
        { id: "comments5", label: t.missionGetComments, progress: totalComments, target: 5 },
        { id: "followers10", label: t.missionGrowCommunity, progress: followers, target: 10 },
    ];
    function claim(id) {
        ctx.showToast("+50 " + t.points);
    }
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700, marginBottom: 14 }, children: t.missionsTitle }), missions.map((m) => {
                const done = m.progress >= m.target;
                const pct = Math.min(100, (m.progress / m.target) * 100);
                return (_jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 12, marginBottom: 10 }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }, children: [_jsx("span", { style: { fontSize: 12.5, fontWeight: 600 }, children: m.label }), _jsxs("span", { className: "lk-mono", style: { fontSize: 11, color: theme.muted }, children: [Math.min(m.progress, m.target), "/", m.target] })] }), _jsx("div", { style: { width: "100%", height: 6, borderRadius: 10, background: theme.edge, overflow: "hidden", marginBottom: done ? 8 : 0 }, children: _jsx("div", { style: { height: "100%", width: pct + "%", background: `${theme.teal}`, borderRadius: 10 } }) }), done && (_jsx("button", { className: "lk-btn", onClick: () => claim(m.id), style: { background: theme.gold, color: "#fff", fontWeight: 700, borderRadius: 10, padding: "5px 12px", fontSize: 11 }, children: t.missionClaim }))] }, m.id));
            })] }));
}
/* ---------------- TRENDING ---------------- */
function TrendingView({ ctx }) {
    const { t, theme, videos } = ctx;
    const scored = videos.map((v) => {
        const ageHours = Math.max(1, (Date.now() - v.uploadedAt) / 3600000);
        const score = (v.views * 0.4 + v.likes * 3 + (v.shares || 0) * 5 + (v.commentsArr || []).length * 4) / Math.pow(ageHours, 0.3);
        return { ...v, score };
    }).sort((a, b) => b.score - a.score);
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700 }, children: t.trendingTitle }), _jsx("div", { style: { fontSize: 12, color: theme.muted, marginBottom: 14 }, children: t.trendingSubtitle }), scored.map((v, i) => (_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 10, marginBottom: 8 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 16, fontWeight: 700, color: theme.gold, width: 24 }, children: i + 1 }), _jsx("div", { style: { width: 46, height: 46, borderRadius: 10, background: v.hue, flexShrink: 0 } }), _jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [_jsx("div", { style: { fontSize: 12.5, fontWeight: 700 }, children: v.owner }), _jsx("div", { style: { fontSize: 11, color: theme.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: v.desc })] }), _jsx("div", { className: "lk-mono", style: { fontSize: 11, color: theme.gold, flexShrink: 0 }, children: v.views.toLocaleString() })] }, v.id)))] }));
}
/* ---------------- TOP CREATORS ---------------- */
function TopCreatorsView({ ctx }) {
    const { t, theme, videos, users } = ctx;
    const [period, setPeriod] = useState("today");
    const totals = {};
    videos.forEach((v) => { totals[v.owner] = (totals[v.owner] || 0) + v.views; });
    const factor = { today: 0.15, week: 0.5, month: 1 };
    const ranked = Object.entries(totals).map(([owner, views]) => {
        const h = seedHash(owner + period);
        const est = Math.round(views * factor[period] * (0.7 + (h % 60) / 100));
        return { owner, views: period === "month" ? views : est };
    }).sort((a, b) => b.views - a.views);
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700, marginBottom: 10 }, children: t.topTitle }), _jsx("div", { style: { display: "flex", gap: 8, marginBottom: 12 }, children: ["today", "week", "month"].map((p) => (_jsx("button", { className: "lk-btn", onClick: () => setPeriod(p), style: { background: period === p ? theme.teal : theme.card, color: period === p ? "#fff" : theme.cream, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: "6px 12px", fontSize: 11.5, fontWeight: 600 }, children: p === "today" ? t.periodToday : p === "week" ? t.periodWeek : t.periodMonth }, p))) }), ranked.map((r, i) => {
                const level = getLevelInfo(totals[r.owner]);
                return (_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 10, marginBottom: 8 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 15, fontWeight: 700, color: i < 3 ? theme.gold : theme.muted, width: 22 }, children: i + 1 }), _jsx("div", { style: { width: 36, height: 36, borderRadius: 10, background: `${theme.sunset}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", flexShrink: 0 }, children: r.owner[0]?.toUpperCase() }), _jsxs("div", { style: { flex: 1 }, children: [_jsx("div", { style: { fontSize: 12.5, fontWeight: 700 }, children: r.owner }), _jsx(LevelBadge, { theme: theme, level: level.cur.key, label: level.cur.label[ctx.lang], size: "sm" })] }), _jsx("div", { className: "lk-mono", style: { fontSize: 11.5, color: theme.gold }, children: r.views.toLocaleString() })] }, r.owner));
            }), _jsx("div", { style: { fontSize: 10.5, color: theme.muted, textAlign: "center", marginTop: 8 }, children: t.estimateNote })] }));
}
/* ---------------- COLLECTIONS ---------------- */
function CollectionsView({ ctx }) {
    const { t, theme, collections, currentUser, videos } = ctx;
    const [newName, setNewName] = useState("");
    if (!currentUser)
        return _jsx(LockedPanel, { ctx: ctx });
    const mine = collections[currentUser] || {};
    const names = Object.keys(mine);
    const [openName, setOpenName] = useState(null);
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700, marginBottom: 14 }, children: t.collectionsTitle }), _jsxs("div", { style: { display: "flex", gap: 8, marginBottom: 16 }, children: [_jsx("input", { value: newName, onChange: (e) => setNewName(e.target.value), placeholder: t.collectionName, style: { flex: 1, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 9, color: theme.cream, fontSize: 12.5 } }), _jsxs("button", { className: "lk-btn", onClick: () => { if (newName.trim()) {
                            ctx.createCollection(newName.trim());
                            setNewName("");
                        } }, style: { background: theme.teal, color: "#fff", fontWeight: 700, borderRadius: 10, padding: "0 14px", fontSize: 12.5, display: "flex", alignItems: "center", gap: 4 }, children: [_jsx(Plus, { size: 14 }), " ", t.createBtn] })] }), names.length === 0 && _jsx("div", { style: { fontSize: 12.5, color: theme.muted }, children: t.noCollections }), names.map((name) => (_jsxs("div", { style: { marginBottom: 10 }, children: [_jsxs("button", { className: "lk-btn", onClick: () => setOpenName(openName === name ? null : name), style: { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 12, color: theme.cream }, children: [_jsxs("span", { style: { fontSize: 13, fontWeight: 700 }, children: [name, " (", (mine[name] || []).length, ")"] }), openName === name ? _jsx(ChevronDown, { size: 16 }) : _jsx(ChevronRight, { size: 16 })] }), openName === name && (_jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }, children: [(mine[name] || []).length === 0 && _jsx("div", { style: { fontSize: 11.5, color: theme.muted, gridColumn: "1 / -1" }, children: t.noVideos }), (mine[name] || []).map((vid) => {
                                const v = videos.find((x) => x.id === vid);
                                if (!v)
                                    return null;
                                return (_jsxs("div", { style: { background: v.hue, borderRadius: 10, padding: 8, position: "relative" }, children: [_jsx("div", { style: { fontSize: 10.5, color: "#fff", fontWeight: 700 }, children: v.owner }), _jsx("button", { className: "lk-btn", onClick: () => ctx.toggleInCollection(name, vid), style: { position: "absolute", top: 4, right: 4, background: "rgba(0,0,0,0.5)", color: "#fff", borderRadius: "50%", width: 20, height: 20, fontSize: 10 }, children: "\u00D7" })] }, vid));
                            })] }))] }, name))), names.length > 0 && (_jsxs("div", { style: { marginTop: 20 }, children: [_jsx("div", { style: { fontSize: 11, color: theme.muted, fontWeight: 700, marginBottom: 8 }, children: t.addToCollection }), videos.map((v) => (_jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${theme.edge}` }, children: [_jsxs("span", { style: { fontSize: 11.5 }, children: [v.owner, " \u00B7 ", v.desc.slice(0, 18)] }), _jsxs("select", { onChange: (e) => { if (e.target.value) {
                                    ctx.toggleInCollection(e.target.value, v.id);
                                    e.target.value = "";
                                } }, style: { background: theme.card, color: theme.cream, border: `1px solid ${theme.edge}`, borderRadius: 8, fontSize: 10.5, padding: "3px 6px" }, children: [_jsx("option", { value: "", children: "+" }), names.map((n) => _jsx("option", { value: n, children: n }, n))] })] }, v.id)))] }))] }));
}
/* ---------------- ACADEMY ---------------- */
function AcademyView({ ctx }) {
    const { t, theme, lang, currentUser, academyProgress } = ctx;
    const [openId, setOpenId] = useState(null);
    const lessons = ACADEMY_LESSONS[lang] || ACADEMY_LESSONS.en;
    const mine = academyProgress[currentUser] || [];
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700, marginBottom: 14 }, children: t.academyTitle }), lessons.map((l) => {
                const done = mine.includes(l.id);
                return (_jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, marginBottom: 8, overflow: "hidden" }, children: [_jsxs("button", { className: "lk-btn", onClick: () => setOpenId(openId === l.id ? null : l.id), style: { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", padding: 12, color: theme.cream }, children: [_jsxs("span", { style: { fontSize: 12.5, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }, children: [done && _jsx(BadgeCheck, { size: 14, color: theme.teal }), " ", l.title] }), openId === l.id ? _jsx(ChevronDown, { size: 16 }) : _jsx(ChevronRight, { size: 16 })] }), openId === l.id && (_jsxs("div", { style: { padding: "0 12px 12px" }, children: [_jsx("div", { style: { fontSize: 12, color: theme.muted, lineHeight: 1.6, marginBottom: 10 }, children: l.body }), !done && (_jsx("button", { className: "lk-btn", onClick: () => ctx.markLesson(l.id), style: { background: theme.teal, color: "#fff", fontWeight: 700, borderRadius: 10, padding: "5px 12px", fontSize: 11 }, children: t.lessonComplete }))] }))] }, l.id));
            })] }));
}
/* ---------------- COMMUNITY ---------------- */
function UserAvatar({ users, name, size = 30, theme }) {
    const src = users?.[name]?.avatar;
    return (_jsx("span", { style: { width: size, height: size, borderRadius: "50%", background: theme.teal, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", overflow: "hidden", fontWeight: 800, fontSize: size * 0.42, flex: "none" }, children: src ? _jsx("img", { src: src, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : String(name || "?")[0].toUpperCase() }));
}
function CommunityView({ ctx }) {
    const { t, theme } = ctx;
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700, marginBottom: 14, textAlign: "center" }, children: t.communityTitle }), _jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 16, padding: 16, minHeight: "60vh" }, children: [_jsx("div", { style: { fontSize: 11, color: theme.muted, fontWeight: 700, marginBottom: 8 }, children: t.communityRules }), _jsxs("ul", { style: { margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.8, color: theme.cream, marginBottom: 20 }, children: [_jsx("li", { children: t.rules1 }), _jsx("li", { children: t.rules2 }), _jsx("li", { children: t.rules3 }), _jsx("li", { children: t.rules4 })] })] })] }));
}
/* ---------------- LIVE ---------------- */
function LiveView({ ctx }) {
    const { t, theme, myTotalViews } = ctx;
    const [showNote, setShowNote] = useState(false);
    const level = getLevelInfo(myTotalViews);
    const eligible = level.idx >= 2;
    if (!ctx.currentUser)
        return _jsx(LockedPanel, { ctx: ctx });
    return (_jsxs("div", { style: { padding: 18 }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 17, fontWeight: 700 }, children: t.liveTitle }), _jsx("span", { style: { background: theme.gold + "22", color: theme.gold, border: `1px solid ${theme.gold}`, borderRadius: 10, padding: "2px 8px", fontSize: 9.5, fontWeight: 700 }, children: t.liveDemo })] }), _jsxs("div", { style: { borderRadius: 16, minHeight: 220, background: `#13141F`, border: `1px solid ${theme.edge}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 14, marginBottom: 14 }, children: [_jsx(Radio, { size: 30, color: theme.sunset }), _jsx("div", { style: { fontSize: 12.5, color: theme.muted }, children: eligible ? t.liveEligible : t.liveNotEligible }), _jsx("button", { className: "lk-btn", onClick: () => setShowNote(true), disabled: !eligible, style: { background: eligible ? theme.sunset : theme.edge, color: eligible ? "#fff" : theme.muted, fontWeight: 700, padding: "10px 20px", borderRadius: 10, fontSize: 12.5 }, children: t.liveStart })] }), showNote && (_jsx(Modal, { theme: theme, onClose: () => setShowNote(false), title: t.liveTitle, children: _jsx("div", { style: { fontSize: 12.5, color: theme.cream, lineHeight: 1.6 }, children: t.liveNotAvailable }) }))] }));
}
/* ---------------- MORE HUB (fallback) ---------------- */
function MoreHubView({ ctx }) {
    const { theme, currentUser } = ctx;
    const items = [
        ["Studio Lakou", Play, () => ctx.setView("dashboard")],
        ["Mon compte", User, () => ctx.setView("profile")],
        ["Portefeuille", Wallet, () => ctx.setView("wallet")],
        ["Paramètres", Settings, () => ctx.setView("settings")],
        ["Centre d'aide", CircleDollarSign, () => ctx.setView("community")],
        ["Inspiration", Compass, () => ctx.setView("discover")],
        ["Notifications", Bell, () => ctx.setView("notifications")],
    ];
    return _jsxs("div", { style: { padding: "18px 8px", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", overflowY: "auto" }, children: [_jsx("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 15, overflow: "hidden" }, children: items.map(([label, Icon, onClick], i) => _jsxs("button", { className: "lk-btn", onClick: onClick, style: { width: "100%", display: "flex", alignItems: "center", gap: 8, padding: "13px 8px", background: "none", color: theme.cream, borderBottom: i < items.length - 1 ? `1px solid ${theme.edge}` : "none", textAlign: "left", fontSize: 12.5 }, children: [_jsx(Icon, { size: 16, color: theme.muted }), _jsx("span", { style: { flex: 1 }, children: label }), _jsx(ChevronRight, { size: 15, color: theme.muted })] }, label)) }), currentUser && _jsx("button", { className: "lk-btn", onClick: () => { ctx.setView("feed"); ctx.setCurrentUser?.(null); }, style: { width: "100%", marginTop: "auto", background: "none", border: `1px solid ${theme.sunset}66`, color: theme.sunset, borderRadius: 12, padding: 11, fontWeight: 800 }, children: "D\u00E9connexion" })] });
}
function ChangeUsername({ ctx }) {
    const { theme } = ctx;
    const [value, setValue] = useState("");
    const [busy, setBusy] = useState(false);
    return (_jsxs("div", { style: { marginTop: 14 }, children: [_jsx("div", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: "Changer le nom d'utilisateur" }), _jsxs("div", { style: { display: "flex", gap: 8, marginTop: 6 }, children: [_jsx("input", { "aria-label": "Nouveau nom d'utilisateur", autoCapitalize: "none", value: value, onChange: (e) => setValue(e.target.value), placeholder: "nouveau_nom", style: { flex: 1, minWidth: 0, background: theme.bg, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 9, color: theme.cream, fontSize: 13 } }), _jsx("button", { className: "lk-btn", disabled: busy || !value.trim(), onClick: async () => { setBusy(true); const ok = await ctx.changeUsername(value); setBusy(false); if (ok)
                            setValue(""); }, style: { background: theme.teal, color: "#fff", borderRadius: 10, padding: "0 14px", fontWeight: 800, fontSize: 12.5 }, children: busy ? "…" : "Changer" })] }), _jsx("div", { style: { fontSize: 11, color: theme.muted, marginTop: 5 }, children: "Un changement tous les 14 jours. Le nom affich\u00E9 reste s\u00E9par\u00E9 et peut \u00EAtre partag\u00E9." })] }));
}
function SettingsView({ ctx }) {
    const { theme, lang, t, currentUser, users } = ctx;
    const u = currentUser ? users[currentUser] : null;
    return _jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 21, fontWeight: 700, textAlign: "center" }, children: "Param\u00E8tres" }), _jsx("div", { style: { height: 15 } }), currentUser && _jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 13, padding: 12 }, children: [_jsx("div", { style: { fontWeight: 800, fontSize: 12.5, marginBottom: 10 }, children: "S\u00E9curit\u00E9" }), _jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 9 }, children: [_jsx("span", { style: { fontSize: 12 }, children: "Double authentification" }), _jsx("button", { className: "lk-btn", onClick: ctx.toggleTwoFA, style: { background: u?.twoFA ? theme.teal : theme.edge, color: u?.twoFA ? theme.bg : theme.cream, borderRadius: 10, padding: "5px 10px", fontSize: 10, fontWeight: 800 }, children: u?.twoFA ? "Activée" : "Désactivée" })] }), _jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [_jsx("span", { style: { fontSize: 12 }, children: "Liste d'amis priv\u00E9e" }), _jsx("button", { className: "lk-btn", onClick: ctx.toggleFriendsPrivacy, style: { background: u?.friendsPrivate ? theme.teal : theme.edge, color: u?.friendsPrivate ? theme.bg : theme.cream, borderRadius: 10, padding: "5px 10px", fontSize: 10, fontWeight: 800 }, children: u?.friendsPrivate ? "Activée" : "Désactivée" })] }), _jsx("div", { style: { marginTop: 12, fontSize: 10.5, color: theme.muted }, children: "Personnes autoris\u00E9es \u00E0 consulter tes amis" }), (u?.followers || []).slice(0, 8).map(name => { const allowed = (u.friendApprovals || []).includes(name); return _jsxs("button", { className: "lk-btn", onClick: () => { const next = allowed ? (u.friendApprovals || []).filter(x => x !== name) : [...(u.friendApprovals || []), name]; ctx.persistUsers({ ...users, [currentUser]: { ...u, friendApprovals: next } }); }, style: { display: "flex", width: "100%", justifyContent: "space-between", marginTop: 6, background: "none", color: theme.cream, borderBottom: `1px solid ${theme.edge}`, padding: "6px 0", fontSize: 11 }, children: [_jsxs("span", { children: ["@", name] }), _jsx("span", { style: { color: allowed ? theme.gold : theme.muted, fontWeight: 800 }, children: allowed ? "Autorisé" : "Autoriser" })] }, name); })] }), [
                ["Appareils connectés", _jsxs(_Fragment, { children: ["Cet appareil : ", /Android/i.test(navigator.userAgent) ? "téléphone Android" : /iPhone|iPad/i.test(navigator.userAgent) ? "iPhone / iPad" : "ordinateur", ". La liste des autres appareils demande un serveur."] })],
                ["Règlement de la communauté", _jsx(_Fragment, { children: "Respecte les autres. Pas de harc\u00E8lement, de haine, de violence ni de contenu sexuel. Ne publie que des vid\u00E9os que tu as le droit d'utiliser. Signale tout contenu qui enfreint ces r\u00E8gles." })],
                ["Support", _jsx(_Fragment, { children: "Le support n'est pas encore en service. Pour un contenu probl\u00E9matique, utilise \u00AB Signaler \u00BB sur la vid\u00E9o." })],
            ].map(([title, body]) => (_jsxs("details", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 13, padding: 12, marginTop: 10 }, children: [_jsx("summary", { style: { fontWeight: 800, fontSize: 12.5, cursor: "pointer" }, children: title }), _jsx("div", { style: { fontSize: 12, color: theme.muted, marginTop: 8, lineHeight: 1.5 }, children: body })] }, title))), _jsxs("details", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 13, padding: 12, marginTop: 10 }, children: [_jsx("summary", { style: { fontWeight: 800, fontSize: 12.5, cursor: "pointer" }, children: "Langue" }), ["fr", "en", "es", "pt", "ht"].filter((l) => LANGS.includes(l)).map((l) => (_jsxs("button", { className: "lk-btn", onClick: () => ctx.setLang(l), style: { display: "flex", justifyContent: "space-between", width: "100%", background: "none", color: lang === l ? theme.gold : theme.cream, padding: "10px 0 0", fontSize: 13, fontWeight: 700 }, children: [_jsx("span", { children: LANG_NAMES[l] }), lang === l && _jsx("span", { children: "\u2713" })] }, l)))] }), _jsx("div", { style: { marginTop: 28 }, children: u && _jsxs("details", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 13, padding: 12, marginBottom: 10 }, children: [_jsx("summary", { style: { fontWeight: 800, fontSize: 12.5, cursor: "pointer" }, children: "Informations du compte" }), [["Nom", u.displayName || currentUser], ["Nom d'utilisateur", "@" + currentUser], ["E-mail", u.email || "Non renseigné"], ["Bio", u.bio || "Aucune"]].map(([k, val]) => (_jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 12, fontSize: 12, marginTop: 10 }, children: [_jsx("span", { style: { color: theme.muted }, children: k }), _jsx("span", { style: { textAlign: "right", overflowWrap: "anywhere" }, children: val })] }, k))), sbSession && _jsx(ChangeUsername, { ctx: ctx }), _jsx("button", { className: "lk-btn", onClick: () => { ctx.setView("profile"); ctx.setShowEditProfile(true); }, style: { width: "100%", marginTop: 12, background: theme.teal, color: "#fff", borderRadius: 10, padding: 9, fontWeight: 800 }, children: "Modifier le profil" })] }) })] });
}
function ConnectionsView({ ctx }) {
    const { theme, users, currentUser } = ctx;
    const [tab, setTab] = useState(ctx.connectionsTab || "followers");
    const [q, setQ] = useState("");
    const target = ctx.profileOwner || currentUser;
    const u = users[target] || {};
    const friends = (u.followers || []).filter(x => (u.following || []).includes(x));
    const list = tab === "followers" ? (u.followers || []) : tab === "following" ? (u.following || []) : friends;
    const canSeeFriends = tab !== "friends" || target === currentUser || !u.friendsPrivate || (u.friendApprovals || []).includes(currentUser);
    const filtered = list.filter(x => x.toLowerCase().includes(q.toLowerCase()));
    return _jsxs("div", { style: { padding: 18 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 21, fontWeight: 700 }, children: "Abonn\u00E9s & abonnements" }), _jsx("div", { style: { display: "flex", gap: 6, margin: "14px 0 10px" }, children: [["followers", "Abonnés"], ["following", "Abonnements"], ["friends", "Amis"]].map(([k, l]) => _jsx("button", { className: "lk-btn", onClick: () => setTab(k), style: { flex: 1, background: tab === k ? theme.teal : theme.card, color: tab === k ? "#fff" : theme.cream, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 9, fontWeight: 800, fontSize: 11 }, children: l }, k)) }), _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 7, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 11, padding: 8, marginBottom: 10 }, children: [_jsx(Search, { size: 15, color: theme.muted }), _jsx("input", { value: q, onChange: e => setQ(e.target.value), placeholder: "Rechercher une personne", style: { flex: 1, border: 0, outline: 0, background: "transparent", color: theme.cream } })] }), tab === "friends" && !canSeeFriends ? _jsx("div", { style: { padding: 25, textAlign: "center", color: theme.muted, fontSize: 12 }, children: "Cette liste d'amis est priv\u00E9e." }) : filtered.map(name => { const x = users[name] || {}; return _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 9, padding: "10px 0", borderBottom: `1px solid ${theme.edge}` }, children: [_jsx("div", { style: { width: 38, height: 38, borderRadius: "50%", background: `${theme.teal}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff" }, children: name[0].toUpperCase() }), _jsxs("div", { children: [_jsx("b", { style: { fontSize: 12.5 }, children: x.displayName || name }), _jsxs("div", { style: { fontSize: 10.5, color: theme.muted }, children: ["@", name] })] })] }, name); }), !filtered.length && _jsx("div", { style: { padding: 25, textAlign: "center", color: theme.muted, fontSize: 12 }, children: "Aucune personne trouv\u00E9e." }), _jsx("div", { style: { marginTop: 20, fontSize: 13, fontWeight: 800 }, children: "Amis" }), _jsx("div", { style: { fontSize: 11, color: theme.muted, marginTop: 4 }, children: u.friendsPrivate ? "Cette liste est privée. Seules les personnes autorisées peuvent la consulter." : "Les amis sont les relations réciproques." })] });
}
/* ---------------- AUTH ---------------- */
function GoogleG() {
    return (_jsxs("svg", { width: "16", height: "16", viewBox: "0 0 48 48", "aria-hidden": "true", children: [_jsx("path", { fill: "#EA4335", d: "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" }), _jsx("path", { fill: "#4285F4", d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.9-2.26 5.36-4.78 7.02l7.73 6c4.51-4.18 7.09-10.36 7.09-17.49z" }), _jsx("path", { fill: "#FBBC05", d: "M10.53 28.59A14.5 14.5 0 0 1 9.5 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.94 23.94 0 0 0 0 24c0 3.86.92 7.51 2.56 10.78l7.97-6.19z" }), _jsx("path", { fill: "#34A853", d: "M24 48c6.48 0 11.92-2.15 15.89-5.82l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48z" })] }));
}
function GoogleModal({ t, theme, onClose, onPick }) {
    const [customEmail, setCustomEmail] = useState("");
    return (_jsxs(Modal, { theme: theme, onClose: onClose, title: t.chooseGoogleAccount, children: [DEMO_GOOGLE_ACCOUNTS.map((acc) => (_jsxs("button", { className: "lk-btn", onClick: () => onPick(acc.name, acc.email), style: { width: "100%", display: "flex", alignItems: "center", gap: 10, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 12, marginBottom: 8, textAlign: "left" }, children: [_jsx("div", { style: { width: 34, height: 34, borderRadius: "50%", background: `${theme.sunset}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", flexShrink: 0 }, children: acc.name[0] }), _jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 700, color: theme.cream }, children: acc.name }), _jsx("div", { style: { fontSize: 11, color: theme.muted }, children: acc.email })] })] }, acc.email))), _jsx("div", { style: { fontSize: 10.5, color: theme.muted, margin: "10px 0 8px", textAlign: "center" }, children: t.orDivider }), _jsxs("div", { style: { display: "flex", gap: 8 }, children: [_jsx("input", { value: customEmail, onChange: (e) => setCustomEmail(e.target.value), placeholder: "email@gmail.com", style: { flex: 1, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 9, color: theme.cream, fontSize: 12.5 } }), _jsx("button", { className: "lk-btn", onClick: () => customEmail.trim() && onPick(customEmail.split("@")[0], customEmail.trim()), style: { background: theme.teal, color: "#fff", fontWeight: 700, borderRadius: 10, padding: "0 14px", fontSize: 12.5 }, children: t.useAnotherAccount })] }), _jsx("div", { style: { fontSize: 10.5, color: theme.muted, marginTop: 12 }, children: t.demoModeGoogle })] }));
}
let authStart = null; // "google" | "email" : écran de connexion à ouvrir directement
function ResetPasswordView({ ctx }) {
    const { theme } = ctx;
    const [pw, setPw] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const save = async (e) => {
        e.preventDefault();
        if (pw.length < 6) {
            setError("Mot de passe : 6 caractères minimum.");
            return;
        }
        setBusy(true);
        try {
            const res = await fetch(SB_URL + "/auth/v1/user", { method: "PUT", headers: { apikey: SB_KEY, Authorization: "Bearer " + recoveryToken, "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
            if (!res.ok)
                throw new Error("Le lien a expiré. Demande un nouveau lien.");
            recoveryToken = null;
            ctx.showToast("Mot de passe changé. Connecte-toi.");
            ctx.setView("auth");
        }
        catch (err) {
            setError(err.message);
            setBusy(false);
        }
    };
    return (_jsxs("form", { onSubmit: save, style: { padding: 24 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 20, fontWeight: 700, marginBottom: 14 }, children: "Nouveau mot de passe" }), _jsx("input", { type: "password", autoComplete: "new-password", "aria-label": "Nouveau mot de passe", value: pw, onChange: (e) => setPw(e.target.value), style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, marginBottom: 10, fontSize: 13.5 } }), error && _jsx("div", { style: { color: theme.sunset, fontSize: 12, marginBottom: 10 }, children: error }), _jsx("button", { type: "submit", disabled: busy, className: "lk-btn", style: { width: "100%", background: theme.teal, color: "#fff", fontWeight: 700, padding: 12, borderRadius: 12, fontSize: 13.5 }, children: "Enregistrer" })] }));
}
function AuthView({ ctx, authMode, setAuthMode, authForm, setAuthForm, authError, onSubmit }) {
    const { t, theme } = ctx;
    const [screen, setScreen] = useState(authStart === "email" ? "email" : "select"); // select | email | phone | forgot
    const [showGoogle, setShowGoogle] = useState(authStart === "google");
    const [googleOn, setGoogleOn] = useState(false);
    const [nameInfo, setNameInfo] = useState(""); // "", "ok", "taken", "invalid"
    useEffect(() => {
        const name = String(authForm.username || "").trim().toLowerCase();
        if (authMode !== "signup" || !name || !sbOnline) {
            setNameInfo("");
            return;
        }
        if (!/^[a-z0-9._]{3,20}$/.test(name)) {
            setNameInfo("invalid");
            return;
        }
        const id = setTimeout(() => {
            sbFetch("/rest/v1/rpc/username_available", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ p_name: name }) })
                .then((ok) => setNameInfo(ok ? "ok" : "taken")).catch(() => setNameInfo(""));
        }, 450);
        return () => clearTimeout(id);
    }, [authForm.username, authMode]);
    useEffect(() => {
        fetch(SB_URL + "/auth/v1/settings", { headers: { apikey: SB_KEY } }).then((r) => r.json()).then((d) => setGoogleOn(Boolean(d?.external?.google))).catch(() => { });
    }, []);
    useEffect(() => { authStart = null; }, []);
    const [phone, setPhone] = useState("");
    const [phoneCode, setPhoneCode] = useState("");
    const [phoneStage, setPhoneStage] = useState("enter");
    const [phoneError, setPhoneError] = useState("");
    const [forgotUser, setForgotUser] = useState("");
    const [forgotCode, setForgotCode] = useState("");
    const [forgotNewPass, setForgotNewPass] = useState("");
    const [forgotStage, setForgotStage] = useState("enter");
    const [forgotError, setForgotError] = useState("");
    function sendPhoneCode() {
        if (!phone.trim())
            return;
        ctx.handlePhoneSendCode(phone.trim());
        setPhoneStage("verify");
        setPhoneError("");
    }
    function verifyPhoneCode() {
        const ok = ctx.handlePhoneVerify(phone.trim(), phoneCode.trim());
        if (!ok)
            setPhoneError(t.wrongCode);
    }
    function sendForgotCode() {
        const ok = ctx.handleForgotSendCode(forgotUser.trim());
        if (!ok) {
            setForgotError(t.userNotFound);
            return;
        }
        setForgotStage("reset");
        setForgotError("");
    }
    function submitForgotReset() {
        const ok = ctx.handleForgotReset(forgotUser.trim(), forgotCode.trim(), forgotNewPass);
        if (!ok) {
            setForgotError(t.wrongCode);
            return;
        }
        setForgotStage("enter");
        setScreen("email");
        setAuthMode("login");
    }
    if (screen === "select") {
        return (_jsxs("div", { style: { padding: 24 }, children: [_jsx("div", { style: { display: "flex", justifyContent: "center", marginBottom: 18 }, children: _jsx("span", { className: "lk-display", style: { fontSize: 30, fontWeight: 800 }, children: "Lakou" }) }), googleOn && (_jsxs("button", { className: "lk-btn", onClick: () => { location.href = SB_URL + "/auth/v1/authorize?provider=google&redirect_to=" + encodeURIComponent(location.href.split("#")[0]); }, style: { width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#fff", color: "#1f1f1f", borderRadius: 12, padding: 13, fontWeight: 700, marginBottom: 10 }, children: [_jsxs("svg", { width: "18", height: "18", viewBox: "0 0 48 48", "aria-hidden": "true", children: [_jsx("path", { fill: "#EA4335", d: "M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.5 17.7 9.5 24 9.5z" }), _jsx("path", { fill: "#4285F4", d: "M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" }), _jsx("path", { fill: "#FBBC05", d: "M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.100 0 24s.9 7.600 2.600 10.800l7.900-6.100z" }), _jsx("path", { fill: "#34A853", d: "M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.600-5.900c-2.100 1.400-4.900 2.300-8.300 2.300-6.300 0-11.600-4-13.500-9.700l-7.900 6.100C6.500 42.600 14.600 48 24 48z" })] }), "Continuer avec Google"] })), _jsxs("button", { className: "lk-btn", onClick: () => setScreen("email"), style: { width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: theme.card, border: `1px solid ${theme.edge}`, color: theme.cream, borderRadius: 12, padding: 12, fontSize: 13.5, fontWeight: 700, marginBottom: 10 }, children: [_jsx(Mail, { size: 16 }), " ", t.continueEmail] }), _jsx("div", { style: { textAlign: "center", color: theme.muted, fontWeight: 700, margin: "48px 0 12px" }, children: "ou" }), _jsx("button", { className: "lk-btn", onClick: () => setScreen("email"), style: { width: "100%", background: theme.teal, color: "#fff", borderRadius: 12, padding: 14, fontWeight: 800 }, children: t.login }), showGoogle && (_jsx(GoogleModal, { t: t, theme: theme, onClose: () => setShowGoogle(false), onPick: (name, email) => { setShowGoogle(false); ctx.handleGoogleAuth(name, email); } }))] }));
    }
    if (screen === "phone") {
        return (_jsxs("div", { style: { padding: 24 }, children: [_jsxs("button", { className: "lk-btn", onClick: () => { setScreen("select"); setPhoneStage("enter"); setPhone(""); setPhoneCode(""); setPhoneError(""); }, style: { background: "none", color: theme.muted, fontSize: 12, display: "flex", alignItems: "center", gap: 4, marginBottom: 14 }, children: [_jsx(ArrowLeft, { size: 14 }), " ", t.backBtn] }), _jsx("div", { className: "lk-display", style: { fontSize: 18, fontWeight: 700, marginBottom: 10 }, children: t.continuePhone }), phoneStage === "enter" ? (_jsxs(_Fragment, { children: [_jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.phoneNumber }), _jsx("input", { value: phone, onChange: (e) => setPhone(e.target.value), placeholder: t.phonePlaceholder, style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, margin: "6px 0 14px", fontSize: 13.5 } }), _jsx("button", { className: "lk-btn", onClick: sendPhoneCode, style: { width: "100%", background: theme.teal, color: "#fff", fontWeight: 700, padding: 12, borderRadius: 12, fontSize: 13.5 }, children: t.sendCode })] })) : (_jsxs(_Fragment, { children: [_jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.verificationCode }), _jsx("input", { value: phoneCode, onChange: (e) => setPhoneCode(e.target.value), maxLength: 6, style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, margin: "6px 0 8px", fontSize: 13.5 } }), phoneError && _jsx("div", { style: { color: theme.sunset, fontSize: 12, marginBottom: 10 }, children: phoneError }), _jsx("button", { className: "lk-btn", onClick: verifyPhoneCode, style: { width: "100%", background: theme.teal, color: "#fff", fontWeight: 700, padding: 12, borderRadius: 12, fontSize: 13.5, marginBottom: 8 }, children: t.verifyCode }), _jsx("button", { className: "lk-btn", onClick: sendPhoneCode, style: { width: "100%", background: "none", color: theme.gold, fontWeight: 700, padding: 8, fontSize: 12 }, children: t.resendCode })] })), _jsx("div", { style: { fontSize: 10.5, color: theme.muted, textAlign: "center", marginTop: 14 }, children: t.demoModeSms })] }));
    }
    if (screen === "forgot") {
        const send = async (e) => {
            e.preventDefault();
            const email = forgotUser.trim().toLowerCase();
            if (!/^\S+@\S+\.\S+$/.test(email)) {
                setForgotError("E-mail non valide.");
                return;
            }
            if (!sbOnline) {
                setForgotError("Indisponible en mode test hors ligne.");
                return;
            }
            try {
                await sbFetch("/auth/v1/recover?redirect_to=" + encodeURIComponent(location.href.split("#")[0]), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
                setForgotError("");
                setForgotStage("sent");
            }
            catch (err) {
                setForgotError(err.message);
            }
        };
        return (_jsxs("div", { style: { padding: 24 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 20, fontWeight: 700, marginBottom: 6 }, children: "Mot de passe oubli\u00E9" }), forgotStage === "sent" ? (_jsx("div", { style: { fontSize: 13, color: theme.cream, lineHeight: 1.6 }, children: "Si cet e-mail a un compte, un lien vient d'\u00EAtre envoy\u00E9. Ouvre-le depuis ton t\u00E9l\u00E9phone pour choisir un nouveau mot de passe. Pense \u00E0 regarder dans les courriers ind\u00E9sirables." })) : (_jsxs("form", { onSubmit: send, children: [_jsx("div", { style: { fontSize: 12.5, color: theme.muted, marginBottom: 16 }, children: "Entre l'e-mail de ton compte. Tu recevras un lien pour choisir un nouveau mot de passe." }), _jsx("input", { type: "email", autoComplete: "email", "aria-label": "E-mail", value: forgotUser, onChange: (e) => setForgotUser(e.target.value), style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, marginBottom: 10, fontSize: 13.5 } }), forgotError && _jsx("div", { style: { color: theme.sunset, fontSize: 12, marginBottom: 10 }, children: forgotError }), _jsx("button", { type: "submit", className: "lk-btn", style: { width: "100%", background: theme.teal, color: "#fff", fontWeight: 700, padding: 12, borderRadius: 12, fontSize: 13.5 }, children: "Envoyer le lien" })] })), _jsx("button", { className: "lk-btn", onClick: () => { setScreen("email"); setForgotStage("enter"); setForgotError(""); }, style: { background: "none", color: theme.gold, fontSize: 12.5, fontWeight: 700, marginTop: 18 }, children: "Retour \u00E0 la connexion" })] }));
    }
    return (_jsxs("div", { style: { padding: 24 }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 20, fontWeight: 700, marginBottom: 4 }, children: authMode === "login" ? t.welcomeBack : t.joinNow }), _jsx("div", { style: { fontSize: 12.5, color: theme.muted, marginBottom: 20 }, children: t.tagline }), _jsxs("form", { onSubmit: onSubmit, children: [_jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: "E-mail" }), _jsx("input", { type: "email", autoComplete: "email", value: authForm.email, onChange: (e) => setAuthForm({ ...authForm, email: e.target.value }), style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, margin: "6px 0 14px", fontSize: 13.5 } }), authMode === "signup" && _jsxs(_Fragment, { children: [_jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.username }), _jsx("input", { autoCapitalize: "none", value: authForm.username, onChange: (e) => setAuthForm({ ...authForm, username: e.target.value }), style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, margin: "6px 0 6px", fontSize: 13.5 } }), _jsx("div", { style: { fontSize: 11.5, minHeight: 16, marginBottom: 12, color: nameInfo === "ok" ? theme.gold : nameInfo ? theme.sunset : theme.muted }, children: nameInfo === "ok" ? "Ce nom est disponible ✓" : nameInfo === "taken" ? "Ce nom est déjà pris." : nameInfo === "invalid" ? "3 à 20 lettres minuscules, chiffres, point ou tiret bas." : "Ton nom unique, par exemple @jhony." })] }), _jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.password }), _jsx("input", { type: "password", value: authForm.password, onChange: (e) => setAuthForm({ ...authForm, password: e.target.value }), style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, margin: "6px 0 8px", fontSize: 13.5 } }), authError && _jsx("div", { style: { color: theme.sunset, fontSize: 12, marginBottom: 10 }, children: authError }), authMode === "login" && (_jsx("div", { style: { textAlign: "right", marginBottom: 8 }, children: _jsx("button", { type: "button", className: "lk-btn", onClick: () => setScreen("forgot"), style: { background: "none", color: theme.gold, fontSize: 12, fontWeight: 700 }, children: "Mot de passe oubli\u00E9 ?" }) })), _jsx("button", { type: "submit", className: "lk-btn", style: { width: "100%", background: theme.teal, color: "#fff", fontWeight: 700, padding: 12, borderRadius: 12, marginTop: 8, fontSize: 13.5 }, children: authMode === "login" ? t.login : t.signup })] }), _jsxs("div", { style: { textAlign: "center", marginTop: 16, fontSize: 12.5, color: theme.muted }, children: [authMode === "login" ? t.needAccount : t.haveAccount, " ", _jsx("button", { className: "lk-btn", onClick: () => setAuthMode(authMode === "login" ? "signup" : "login"), style: { background: "none", color: theme.gold, fontWeight: 700 }, children: authMode === "login" ? t.signup : t.login })] })] }));
}
const INTEREST_ICONS = { sport: Dumbbell, motivation: Flame, music: Music, humor: Laugh, tech: Cpu, education: GraduationCap };
function OnboardingView({ ctx }) {
    const { t, theme, lang } = ctx;
    const [picked, setPicked] = useState([]);
    const [chosenLang, setChosenLang] = useState(lang);
    function toggle(key) {
        setPicked((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
    }
    return (_jsxs("div", { style: { padding: 24, minHeight: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }, children: [_jsx("div", { className: "lk-display", style: { fontSize: 21, fontWeight: 700, marginBottom: 4, textAlign: "center" }, children: t.onboardingTitle }), _jsx("div", { style: { fontSize: 12.5, color: theme.muted, marginBottom: 20, textAlign: "center" }, children: t.onboardingSubtitle }), _jsxs("div", { style: { fontSize: 11, color: theme.muted, fontWeight: 700, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }, children: [_jsx(Globe, { size: 13 }), " ", t.language] }), _jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 26 }, children: LANGS.map((l) => (_jsx("button", { className: "lk-btn", onClick: () => setChosenLang(l), style: { background: chosenLang === l ? theme.teal : theme.card, color: chosenLang === l ? "#fff" : theme.cream, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: "7px 13px", fontSize: 12, fontWeight: 600 }, children: LANG_NAMES[l] }, l))) }), _jsx("div", { style: { fontSize: 11, color: theme.muted, fontWeight: 700, marginBottom: 8 }, children: t.interestsPick }), _jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 22 }, children: INTEREST_KEYS.map((key) => (_jsxs("button", { className: "lk-btn", onClick: () => toggle(key), style: { background: picked.includes(key) ? theme.teal : theme.card, color: picked.includes(key) ? "#fff" : theme.cream, border: `1px solid ${theme.edge}`, borderRadius: 14, aspectRatio: "1 / 1", padding: 6, minWidth: 0, overflowWrap: "anywhere", fontSize: 12.5, fontWeight: 600 }, children: [(() => { const Icon = INTEREST_ICONS[key]; return _jsx(Icon, { size: 30, style: { display: "block", margin: "0 auto 8px" } }); })(), interestLabel(t, key)] }, key))) }), _jsxs("div", { style: { marginTop: "auto", display: "flex", flexDirection: "column" }, children: [_jsx("button", { className: "lk-btn", onClick: () => ctx.completeOnboarding(picked, chosenLang), style: { width: "100%", background: theme.teal, color: "#fff", fontWeight: 700, padding: 12, borderRadius: 12, fontSize: 13.5, marginBottom: 8 }, children: t.continueBtn }), _jsx("button", { className: "lk-btn", onClick: () => ctx.completeOnboarding([], null), style: { width: "100%", background: "none", color: theme.muted, fontWeight: 700, padding: 10, fontSize: 12.5 }, children: t.skipBtn })] })] }));
}
function AdminGate({ t, theme, adminPass, setAdminPass, adminError, onSubmit }) {
    return (_jsxs("div", { style: { padding: 24 }, children: [_jsxs("div", { className: "lk-display", style: { fontSize: 18, fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(Shield, { size: 18, color: theme.gold }), " ", t.adminLogin] }), _jsxs("form", { onSubmit: onSubmit, children: [_jsx("label", { style: { fontSize: 11, color: theme.muted, fontWeight: 700 }, children: t.adminPasswordLabel }), _jsx("input", { type: "password", value: adminPass, onChange: (e) => setAdminPass(e.target.value), style: { width: "100%", background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 10, color: theme.cream, margin: "6px 0 8px", fontSize: 13.5 } }), adminError && _jsx("div", { style: { color: theme.sunset, fontSize: 12, marginBottom: 10 }, children: adminError }), _jsx("button", { type: "submit", className: "lk-btn", style: { width: "100%", background: theme.gold, color: "#fff", fontWeight: 700, padding: 12, borderRadius: 12, marginTop: 8, fontSize: 13.5 }, children: t.adminLogin })] })] }));
}
function AdminDashboard({ ctx, onBack }) {
    const { t, theme, videos, users, totalViews, totalRevenue, reports, withdrawals, updateWithdrawalStatus, approveVerification, deleteVideo, moderateVideo, platformSettings, updatePlatformSetting } = ctx;
    const [section, setSection] = useState("dashboard");
    const [userQ, setUserQ] = useState("");
    const [appName, setAppName] = useState(platformSettings.appName || "Lakou");
    const [logo, setLogo] = useState(platformSettings.logoSymbol || "L");
    const [primary, setPrimary] = useState(platformSettings.primaryColor || theme.teal);
    const [accent, setAccent] = useState(platformSettings.accentColor || theme.sunset);
    const [rules, setRules] = useState(platformSettings.communityRules || "");
    const [ads, setAds] = useState(platformSettings.ads || "");
    const filteredUsers = Object.entries(users).filter(([name, u]) => name.toLowerCase().includes(userQ.toLowerCase()) || (u.displayName || "").toLowerCase().includes(userQ.toLowerCase()));
    const totalWithdrawals = withdrawals.reduce((s, x) => s + (x.status === "Payée" ? x.amount : 0), 0);
    const nav = ["dashboard", "users", "videos", "payments", "platform"];
    const navLabel = { dashboard: "Tableau de bord", users: "Utilisateurs", videos: "Vidéos", payments: "Paiements", platform: "Plateforme" };
    const stat = (label, value) => _jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 14, padding: 13, flex: 1, minWidth: 120 }, children: [_jsx("div", { style: { fontSize: 10, color: theme.muted, fontWeight: 800 }, children: label }), _jsx("div", { className: "lk-mono", style: { fontSize: 19, fontWeight: 800, color: theme.gold, marginTop: 5 }, children: value })] });
    return _jsxs("div", { style: { padding: 16 }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 13 }, children: [_jsxs("div", { className: "lk-display", style: { fontSize: 20, fontWeight: 700, display: "flex", gap: 7, alignItems: "center" }, children: [_jsx(Shield, { size: 18, color: theme.gold }), "Administration"] }), _jsx("button", { className: "lk-btn", onClick: onBack, style: { background: "none", color: theme.muted }, children: _jsx(ArrowLeft, { size: 17 }) })] }), _jsx("div", { style: { display: "flex", gap: 5, overflowX: "auto", marginBottom: 15 }, children: nav.map(k => _jsx("button", { className: "lk-btn", onClick: () => setSection(k), style: { background: section === k ? theme.teal : theme.card, color: section === k ? "#fff" : theme.cream, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: "7px 11px", fontSize: 10.5, fontWeight: 800, whiteSpace: "nowrap" }, children: navLabel[k] }, k)) }), section === "dashboard" && _jsxs(_Fragment, { children: [_jsxs("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [stat("Utilisateurs", Object.keys(users).length), stat("Vidéos", videos.length), stat("Vues", totalViews.toLocaleString()), stat("Revenus", fmtMoney2(totalRevenue)), stat("Retraits payés", fmtMoney2(totalWithdrawals))] }), _jsxs("div", { style: { marginTop: 16, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 14, padding: 13 }, children: [_jsx("b", { style: { fontSize: 13 }, children: "Mod\u00E9ration & signalements" }), reports.filter(r => !r.resolved).slice(0, 5).map(r => _jsxs("div", { style: { padding: "9px 0", borderBottom: `1px solid ${theme.edge}`, fontSize: 11.5 }, children: [r.type, " \u00B7 ", r.targetOwner, " \u2014 ", r.reason] }, r.id)), !reports.some(r => !r.resolved) && _jsx("div", { style: { fontSize: 11, color: theme.muted, marginTop: 8 }, children: "Aucun signalement ouvert." })] })] }), section === "users" && _jsxs(_Fragment, { children: [_jsxs("div", { style: { display: "flex", gap: 7, marginBottom: 10 }, children: [_jsx(Search, { size: 16, color: theme.muted }), _jsx("input", { value: userQ, onChange: e => setUserQ(e.target.value), placeholder: "Rechercher un utilisateur", style: { flex: 1, background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 10, padding: 8, color: theme.cream } })] }), filteredUsers.map(([name, u]) => _jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 10, marginBottom: 7 }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between" }, children: [_jsxs("div", { children: [_jsx("b", { style: { fontSize: 12 }, children: u.displayName || name }), _jsxs("div", { style: { fontSize: 10.5, color: theme.muted }, children: ["@", name] })] }), u.verified && _jsx(BadgeCheck, { size: 15, color: theme.teal })] }), _jsxs("div", { style: { display: "flex", gap: 5, marginTop: 8, flexWrap: "wrap" }, children: [_jsx(ModBtn, { theme: theme, onClick: () => ctx.persistUsers({ ...users, [name]: { ...u, verified: true, verifyPending: false } }), children: "V\u00E9rifier" }), _jsx(ModBtn, { theme: theme, onClick: () => approveVerification(name), children: "Badge \u2713" }), _jsx(ModBtn, { theme: theme, danger: true, onClick: () => ctx.persistUsers({ ...users, [name]: { ...u, banned: !u.banned } }), children: u.banned ? "Réactiver" : "Suspendre" }), _jsx(ModBtn, { theme: theme, danger: true, onClick: () => { const next = { ...users }; delete next[name]; ctx.persistUsers(next); }, children: "Supprimer" })] })] }, name))] }), section === "videos" && _jsx(_Fragment, { children: videos.map(v => _jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 8, padding: "10px 0", borderBottom: `1px solid ${theme.edge}` }, children: [_jsxs("div", { children: [_jsx("b", { style: { fontSize: 12 }, children: v.owner }), _jsxs("div", { style: { fontSize: 10.5, color: theme.muted }, children: [v.desc.slice(0, 45), " \u00B7 ", v.views.toLocaleString(), " vues"] })] }), _jsxs("div", { style: { display: "flex", gap: 5 }, children: [_jsx(ModBtn, { theme: theme, onClick: () => moderateVideo(v.id, "removeMonetization"), children: "D\u00E9mon\u00E9tiser" }), _jsx("button", { className: "lk-btn", onClick: () => deleteVideo(v.id), style: { background: "none", color: theme.sunset }, children: _jsx(Trash2, { size: 15 }) })] })] }, v.id)) }), section === "payments" && _jsxs(_Fragment, { children: [withdrawals.length === 0 && _jsx("div", { style: { fontSize: 12, color: theme.muted }, children: "Aucun retrait." }), withdrawals.map(x => _jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 12, padding: 11, marginBottom: 8 }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between" }, children: [_jsx("b", { style: { fontSize: 12 }, children: x.user }), _jsx("b", { className: "lk-mono", style: { fontSize: 12, color: theme.gold }, children: fmtMoney2(x.amount) })] }), _jsxs("div", { style: { fontSize: 10.5, color: theme.muted, margin: "4px 0 8px" }, children: [x.status, " \u00B7 ", new Date(x.date).toLocaleDateString("fr-FR")] }), _jsxs("div", { style: { display: "flex", gap: 6 }, children: [_jsx(ModBtn, { theme: theme, onClick: () => updateWithdrawalStatus(x.id, "Approuvée"), children: "Approuver" }), x.status === "Approuvée" && _jsx(ModBtn, { theme: theme, onClick: () => updateWithdrawalStatus(x.id, "Payée"), children: "Marquer pay\u00E9e" }), _jsx(ModBtn, { theme: theme, danger: true, onClick: () => updateWithdrawalStatus(x.id, "Refusée"), children: "Refuser" })] })] }, x.id))] }), section === "platform" && _jsxs("div", { style: { background: theme.card, border: `1px solid ${theme.edge}`, borderRadius: 14, padding: 13 }, children: [_jsx("div", { style: { fontWeight: 800, fontSize: 13, marginBottom: 10 }, children: "Identit\u00E9 de la plateforme" }), _jsx("label", { style: { fontSize: 10.5, color: theme.muted }, children: "Nom" }), _jsx("input", { value: appName, onChange: e => setAppName(e.target.value), style: { width: "100%", boxSizing: "border-box", margin: "5px 0 10px", background: theme.bg2, border: `1px solid ${theme.edge}`, borderRadius: 9, padding: 8, color: theme.cream } }), _jsx("label", { style: { fontSize: 10.5, color: theme.muted }, children: "Symbole du logo" }), _jsx("input", { value: logo, maxLength: 2, onChange: e => setLogo(e.target.value), style: { width: "100%", boxSizing: "border-box", margin: "5px 0 10px", background: theme.bg2, border: `1px solid ${theme.edge}`, borderRadius: 9, padding: 8, color: theme.cream } }), _jsxs("div", { style: { display: "flex", gap: 8 }, children: [_jsxs("div", { style: { flex: 1 }, children: [_jsx("label", { style: { fontSize: 10.5, color: theme.muted }, children: "Couleur principale" }), _jsx("input", { type: "color", value: primary, onChange: e => setPrimary(e.target.value), style: { width: "100%", height: 36, marginTop: 5 } })] }), _jsxs("div", { style: { flex: 1 }, children: [_jsx("label", { style: { fontSize: 10.5, color: theme.muted }, children: "Couleur accent" }), _jsx("input", { type: "color", value: accent, onChange: e => setAccent(e.target.value), style: { width: "100%", height: 36, marginTop: 5 } })] })] }), _jsx("label", { style: { fontSize: 10.5, color: theme.muted, display: "block", marginTop: 12 }, children: "R\u00E8glement de la communaut\u00E9" }), _jsx("textarea", { value: rules, onChange: e => setRules(e.target.value), placeholder: "R\u00E8gles affich\u00E9es aux utilisateurs", style: { width: "100%", boxSizing: "border-box", marginTop: 5, minHeight: 70, background: theme.bg2, border: `1px solid ${theme.edge}`, borderRadius: 9, padding: 8, color: theme.cream } }), _jsx("label", { style: { fontSize: 10.5, color: theme.muted, display: "block", marginTop: 12 }, children: "Publicit\u00E9s" }), _jsx("input", { value: ads, onChange: e => setAds(e.target.value), placeholder: "Annonce, partenaire ou emplacement publicitaire", style: { width: "100%", boxSizing: "border-box", marginTop: 5, background: theme.bg2, border: `1px solid ${theme.edge}`, borderRadius: 9, padding: 8, color: theme.cream } }), _jsx("button", { className: "lk-btn", onClick: () => { updatePlatformSetting("appName", appName); updatePlatformSetting("logoSymbol", logo); updatePlatformSetting("primaryColor", primary); updatePlatformSetting("accentColor", accent); updatePlatformSetting("communityRules", rules); updatePlatformSetting("ads", ads); }, style: { width: "100%", background: theme.teal, color: "#fff", borderRadius: 10, padding: 10, fontWeight: 800, marginTop: 13 }, children: "Enregistrer" })] })] });
}
function ModBtn({ theme, onClick, children, danger }) {
    return (_jsx("button", { className: "lk-btn", onClick: onClick, style: { background: "none", border: `1px solid ${danger ? theme.sunset : theme.edge}`, color: danger ? theme.sunset : theme.cream, borderRadius: 10, padding: "4px 9px", fontSize: 10 }, children: children }));
}
