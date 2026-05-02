/* ========================================
   QUIZ.JS - Quiz yardımcı fonksiyonları
   Router.js içindeki renderQuizPage'i destekler
   ======================================== */

// Quiz state'i dışarıdan resetlemek için yardımcı
window.resetQuiz = function(moduleId) {
    window.renderQuizPage(moduleId, document.getElementById('slide-container'));
};
