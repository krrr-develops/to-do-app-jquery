$(document).ready(function () {

    $("#taskInput").keypress(function(e){
        if(e.which === 13){
            addTask();
        }
    });

    function addTask(){
        let task = $("#taskInput").val().trim();

        if(task === ""){
            alert("Enter something!");
            return;
        }

        $("#taskList").append(`
            <li>
                <span>${task}</span>
                <div class="icons">
                    <span class="check">✔</span>
                    <span class="delete">🗑️</span>
                </div>
            </li>
        `);

        $("#taskInput").val("");
    }

    $(document).on("click", ".delete", function () {
        $(this).closest("li").remove();
    });

    $(document).on("click", ".check", function () {
        $(this).closest("li").find("span:first").css({
            "text-decoration": "line-through",
            "color": "#777"
        });
    });

});
