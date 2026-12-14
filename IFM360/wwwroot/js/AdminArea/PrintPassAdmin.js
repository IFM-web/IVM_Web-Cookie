function PrintPass() {
    const content = document.getElementById('visitorCard').innerHTML;

    var content = document.getElementById("visitorCard").outerHTML;

    var w = window.open("", "_blank");

    w.document.write(`
    <html>
        <head>
            <title>Print Visitor Card</title>

        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">

        ${document.querySelectorAll("style")[0]?.outerHTML || ""}

              <style>
            body{
                margin:20px;
              }

            @@media print{
                body{
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                }
            }
            /* Signature Box */
#visitorCard{
    width:850px !important;   /* ya 900px */
    margin:auto !important;
}        </style>

        </head>

        <body>
            ${content}
        </body>
    </html>
    `);

    w.document.close();

    w.onload = function () {
        w.focus();
        w.print();
        w.close();
    };
}