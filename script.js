function calculateAge() {
    // الحصول على قيمة تاريخ الميلاد
    var birthdateInput = document.getElementById("birthdate").value;

    // إنشاء كائن Date باستخدام تاريخ الميلاد
    var birthdate = new Date(birthdateInput);

    // الحصول على تاريخ اليوم
    var today = new Date();

    // حساب الفارق بين تاريخ اليوم وتاريخ الميلاد بالسنوات والشهور والأيام
    var ageInMilliseconds = today - birthdate;

    var years = Math.floor(ageInMilliseconds / (365.25 * 24 * 60 * 60 * 1000));
    var months = Math.floor((ageInMilliseconds % (365.25 * 24 * 60 * 60 * 1000)) / (30.44 * 24 * 60 * 60 * 1000));
    var days = Math.floor((ageInMilliseconds % (30.44 * 24 * 60 * 60 * 1000)) / (24 * 60 * 60 * 1000));

    // عرض النتيجة
    var resultElement = document.getElementById("result");
    resultElement.innerHTML = "عمرك هو " + years + " سنة و " + months + " شهر و " + days + " يوم.";
}

function resetCalculator() {
    // إعادة تفعيل الحاسبة
    document.getElementById("result").innerHTML = "";
    document.getElementById("birthdate").value = "";
}
