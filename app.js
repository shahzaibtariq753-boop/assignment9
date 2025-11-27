document.getElementById("runBtn").onclick = function () {

    let out = "📘 Chapter 4 – Variable Names (Legal & Illegal)\n\n";

    // RULES

    out += "Rule: Variable names cannot be in quotes.\n";
    out += "Rule: Cannot start with a number.\n";
    out += "Rule: Cannot use JavaScript keywords.\n";
    out += "Rule: Cannot contain spaces.\n";
    out += "Rule: Can only contain letters, numbers, $, _\n";
    out += "Rule: Case-sensitive (rose ≠ Rose).\n\n";

    out += "--------------------------------------------------\n";
    out += "LEGAL VARIABLE NAMES\n";
    out += "--------------------------------------------------\n";

    // Legal names
    var userName = "Mark";
    var userResponseTime = 15;
    var $money = 500;
    var _score = 99;
    var userAlert = "Hello!";
    var myVar = 123;
    var rose = "Floribundas"; // lowercase variable

    out += "userName = " + userName + "\n";
    out += "userResponseTime = " + userResponseTime + "\n";
    out += "$money = " + $money + "\n";
    out += "_score = " + _score + "\n";
    out += "userAlert = " + userAlert + "\n";
    out += "myVar = " + myVar + "\n";
    out += "rose = " + rose + "\n\n";

    out += "--------------------------------------------------\n";
    out += "ILLEGAL VARIABLE NAMES (shown as comments)\n";
    out += "--------------------------------------------------\n";

    out += "Examples of illegal variable names:\n";
    out += "1. \"user name\"   → contains space\n";
    out += "2. 1stPlace      → cannot start with number\n";
    out += "3. var           → reserved keyword\n";
    out += "4. alert         → reserved keyword\n";
    out += "5. user-name     → hyphens not allowed\n";
    out += "6. fav breed     → space not allowed\n\n";

    out += "--------------------------------------------------\n";
    out += "CASE SENSITIVITY\n";
    out += "--------------------------------------------------\n";

    // Case sensitivity example
    var Rose; // not assigned, different variable
    out += "rose = " + rose + "\n";
    out += "Rose = " + Rose + " (undefined, different variable)\n\n";

    out += "--------------------------------------------------\n";
    out += "CAMELCASE NAMING (correct convention)\n";
    out += "--------------------------------------------------\n";

    // CamelCase examples
    var userResponse = "Yes";
    var userResponseTimeLimit = 30;

    out += "userResponse = " + userResponse + "\n";
    out += "userResponseTimeLimit = " + userResponseTimeLimit + "\n\n";

    out += "--------------------------------------------------\n";
    out += "DESCRIPTIVE VARIABLE NAMES (recommended)\n";
    out += "--------------------------------------------------\n";

    var userAge = 19;
    var favoriteBreed = "Golden Retriever";
    var bestMovieActress = "Emma Stone";

    out += "userAge = " + userAge + "\n";
    out += "favoriteBreed = " + favoriteBreed + "\n";
    out += "bestMovieActress = " + bestMovieActress + "\n\n";

    out += "Long names are okay but should be readable:\n";
    out += "Example: bestSupportingActressInADramaOrComedy (too long)\n";

    document.getElementById("output").textContent = out;
};
