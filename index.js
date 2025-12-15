        function openPage(pageName) {
            // 1. Hide all pages first
            var i;
            var x = document.getElementsByClassName("page");
            for (i = 0; i < x.length; i++) {
                x[i].style.display = "none";  
            }

            // 2. Show the specific page clicked
            document.getElementById(pageName).style.display = "block";  
        }