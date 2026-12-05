// הגדרות פריסה.
// aiEndpoint: כתובת ה-Cloud Function שמחזירה תשובות AI (ראו functions/index.js).
// בתצוגה בתוך Claude לא צריך אותה; באתר ב-Firebase משאירים '/api/ai' (מוגדר ב-firebase.json).
window.APP_CONFIG = {
  aiEndpoint: '/api/ai'
};
