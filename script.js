window.onload = ()=> {
    init();
}

async function init() {
    document.body.addEventListener("pointerup", function(e) {
        if(event.button === 0) {
            touch(event);
        }
    });
}

async function touch(event) {
    var target = event.target;
    console.log(14, {event, target});

    var elem = target.closest("#main-desktop block card box");
    if(elem) {
        controller.app.open(elem);
    }

    var elem = target.closest(".aside-window");
    if(elem) {
        var actions = target.closest(".window-actions")
        if(actions) {
            var action = target.closest("ico");
            if(action.querySelector(".gg-close")) {
                elem.remove();
            }
        }
    }

    var elem = target.closest('.start-menu');
    if(elem) {
        var box = target.closest('box');
        if(box) {
            controller.app.open(box);
        }
    }

    var elem = target.closest(".menu-start");
    if(elem) {
        document.getElementById('nav-start').classList.toggle('active');
    } else {
        document.getElementById('nav-start').classList.remove('active')
    }
}

window.controller = {};
controller.app = {};
controller.app.open = async function(target) {
    var ppp = document.createElement("aside");
    ppp.classList.add("aside-window");
    ppp.style.height = "480px";
    ppp.style.width = "720px"
    ppp.innerHTML = `
        <header>
            <card class="window-app">
                <section>
                    <box>
                        <row>
                            <ico></ico>
                            <text></text>
                        </row>
                    </box>
                </section>
            </card>
            <card class="window-actions">
                <section>
                    <box>
                        <row>
                            <ico>
                                <n class="gg-math-minus"></n>
                            </ico>
                            <ico>
                                <n class="gg-maximize"></n>
                            </ico>
                            <ico>
                                <n class="gg-close"></n>
                            </ico>
                        </row>
                    </box>
                </section>
            </card>
        </header>
        <section>
            <iframe></iframe>
        </section>
    `;
    ppp.querySelector('.window-app ico').innerHTML = target.querySelector('ico').innerHTML;
    ppp.querySelector('.window-app text').textContent = target.querySelector('text').textContent;
    ppp.querySelector('iframe').src = "/" + target.querySelector('text').textContent.toLowerCase();
    document.getElementById("main-desktop").insertAdjacentHTML("beforeBegin", ppp.outerHTML);
}