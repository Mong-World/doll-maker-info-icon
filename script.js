
const informationButton =
    document.getElementById("informationButton");

const INFORMATION_MENU_TASK =
    "Information Menu";

function openInformationMenu() {
    if (
        typeof PortalsSdk !== "undefined" &&
        typeof PortalsSdk.sendMessageToUnity === "function"
    ) {
        PortalsSdk.sendMessageToUnity(
            JSON.stringify({
                TaskName: INFORMATION_MENU_TASK,
                TaskTargetState: "SetNotActiveToActive",
                Delay: 0
            })
        );

        return;
    }

    console.log(
        "Information Menu would open inside Portals."
    );
}

informationButton.addEventListener(
    "click",
    openInformationMenu
);
