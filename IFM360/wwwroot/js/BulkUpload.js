function validateInput() {

    var deptspan = document.getElementById('deptspan');
    if (txtDepartment.value.length == 0) {
        deptspan.innerHTML = "Please enter Department Name!!";
        deptspan.style.color = "#ff3737";
        document.getElementById("txtDepartment").focus();
        return false;
    } else {
        deptspan.innerHTML = "";
    }

}
function ValidateEmail(email) {
    var mailformat = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    if (email.match(mailformat)) {
        return (true)
    }
    return (false)
}
function isNumberKey(evt) {
    var charCode = (evt.which) ? evt.which : evt.keyCode;
    if (charCode != 46 && charCode > 31
        && (charCode < 48 || charCode > 57))
        return false;
    return true;
}
function allowAlphaNumeric(e) {
    var code = ('charCode' in e) ? e.charCode : e.keyCode;
    if (!(code == 32) && // space
        !(code > 47 && code < 58) && // numeric (0-9)
        !(code > 64 && code < 91) && // upper alpha (A-Z)
        !(code > 96 && code < 123)) { // lower alpha (a-z)
        e.preventDefault();
    }
}
function LoadDivImage(url) {
    var img = new Image();
    var bcgDiv = document.getElementById("divBackground");
    var imgDiv = document.getElementById("divImage");
    var imgFull = document.getElementById("imgFull");
    var imgLoader = document.getElementById("imgLoader");
    imgLoader.style.display = "block";
    img.onload = function () {
        imgFull.src = img.src;
        imgFull.style.display = "block";
        imgLoader.style.display = "none";
    };
    img.src = url;
    var width = document.body.clientWidth;
    if (document.body.clientHeight > document.body.scrollHeight) {
        bcgDiv.style.height = document.body.clientHeight + "px";
    }
    else {
        bcgDiv.style.height = document.body.scrollHeight + "px";
    }
    imgDiv.style.left = (width - 650) / 2 + "px";
    imgDiv.style.top = "20px";
    bcgDiv.style.width = "100%";

    bcgDiv.style.display = "block";
    imgDiv.style.display = "block";
    return false;
}
function HideDiv() {
    var bcgDiv = document.getElementById("divBackground");
    var imgDiv = document.getElementById("divImage");
    var imgFull = document.getElementById("imgFull");
    if (bcgDiv != null) {
        bcgDiv.style.display = "none";
        imgDiv.style.display = "none";
        imgFull.style.display = "none";
    }
}
function validateInputAdmin() {
    // var msgEmail = document.getElementById('Span1');
    //if (email.value.length > 0) {
    //    {
    //        if (ValidateEmail(email.value) != true) {
    //            Span1.innerHTML = "You have entered an invalid Email Address!!";
    //            Span1.style.color = "#ff3737";
    //            document.getElementById("email").focus();
    //            return false;
    //        } else {
    //            Span1.innerHTML = "";
    //        }
    //        return false;
    //    }



    var msgMobile = document.getElementById('Span2');
    if (mobile.value.length == 0) {
        document.getElementById("mobile").focus();
        return false;
    }
    else if (mobile.value.length <= 9) {
        Span2.innerHTML = "You have entered an invalid Mobile Number!!";
        Span2.style.color = "#ff3737";
        document.getElementById("mobile").focus();
        return false;
    } else {
        Span2.innerHTML = "";
    }

    var messageFName = document.getElementById('Span3');
    if (fName.value.length == 0) {
        messageFName.innerHTML = "Please enter Name!!";
        messageFName.style.color = "#ff3737";
        document.getElementById("fName").focus();
        return false;
    } else {
        Span3.innerHTML = "";
    }

    var messageLName = document.getElementById('Span4');
    var location = document.getElementById('location');
    if (location.value.length == 0) {
        messageLName.innerHTML = "Please enter Location!!";
        messageLName.style.color = "#ff3737";
        document.getElementById("location").focus();
        return false;
    } else {
        messageLName.innerHTML = "";
    }


}
    </script >
    <script>
        var mydate = new Date();
        mydate.setDate(mydate.getDate() + 90);

        var day = mydate.getDate();
        if ((day == "1") || (day == "2") || (day == "3") || (day == "4") || (day == "5") || (day == "6") || (day == "7") || (day == "8") || (day == "9")) {
            day = "0" + day;
        }
        var month = ("0" + (mydate.getMonth() + 1)).slice(-2)
        var year = mydate.getFullYear();
        var fullDate = year + '-' + month + '-' + day;

        var mydate1 = new Date();
        var day1 = mydate1.getDate();
        if ((day1 == "1") || (day1 == "2") || (day1 == "3") || (day1 == "4") || (day1 == "5") || (day1 == "6") || (day1 == "7") || (day1 == "8") || (day1 == "9")) {
            day1 = "0" + day1;
        }

        var month1 = ("0" + (mydate1.getMonth() + 1)).slice(-2)
        var year1 = mydate1.getFullYear();
        var maxDate = year1 + '-' + month1 + '-' + day1;
        //   maxDate = (maxDate + 30);
        // var maxdateNew = new Date();
        //  maxDate.setDate(maxDate.getDate() - 30);
        //   alert(maxDate);
        //    var maxdateNew = mydate.setDate(mydate.getDate() - 365);
        //  myDatePicker.setAttribute('min', maxDate);

        if (document.getElementById("hfFromDate").value == '0') {

            document.getElementById("myDatePicker").value = maxDate;
        }
        else {

            document.getElementById("myDatePicker").value = hfFromDate.value;
        }

        //if (document.getElementById("hfToDate").value == '0') {
        //    document.getElementById("myDatePicker1").value = maxDate;
        //}
        //else {
        //    document.getElementById("myDatePicker1").value = hfToDate.value;
        //}


        // document.getElementById("myDatePicker1").value = maxDate;

        var myDatePicker = document.getElementById('myDatePicker');
        myDatePicker.setAttribute('min', maxDate);
        myDatePicker.setAttribute('max', fullDate);

        //var myDatePicker1 = document.getElementById('myDatePicker1');
        //myDatePicker1.setAttribute('min', myDatePicker.value);
        //myDatePicker1.setAttribute('max', maxDate);

        //function changedate() {
            //    myDatePicker1.setAttribute('min', myDatePicker.value);
            //}

            function activeAction() {
                var href = window.location.href;
                var res = href.split("#/");
                var action = res[1];
                if (action == undefined) {
                    action = 'accepted';
                }
                var hdnfldAction = document.getElementById('hdnfldAction');
                hdnfldAction.value = action;
            }