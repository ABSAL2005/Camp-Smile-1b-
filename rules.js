class Start extends Scene {
    create() {
        this.engine.inventory = []; // global inventory
        this.engine.setTitle(this.engine.storyData.Title); // TODO: replace this text using this.engine.storyData to find the story title
        this.engine.addChoice("Begin the story");
    }

    handleChoice() {
        this.engine.gotoScene(Location, this.engine.storyData.InitialLocation);
    }
}

class Location extends Scene {
    create(key) {
        this.engine.currentKey = key;
        let locationData = this.engine.storyData.Locations[key]; // TODO: use `key` to get the data object for the current story location
        this.engine.show(locationData.Body); // TODO: replace this text by the Body of the location data

        if(locationData.Item && !this.engine.inventory.includes(locationData.Item)) {
            this.engine.inventory.push(locationData.Item);
            this.engine.show("(You picked up: " + locationData.Item + ")");
        }

        if(this.engine.currentKey === "Broadcast Room") {
            this.engine.addChoice("Turn TV ON", { action: "on" });
            this.engine.addChoice("Turn TV OFF", { action: "off" });
        }


        if(locationData.Choices) { // TODO: check if the location has any Choices
            for(let choice of locationData.Choices) { // TODO: loop over the location's Choices
                if(choice.Requires && !this.engine.inventory.includes(choice.Requires)) {
                    this.engine.show("(Locked)");
                } else {
                    this.engine.addChoice(choice.Text, choice);
                }
            }
        } else {
            this.engine.addChoice("The end.")
        }
    }

    handleChoice(choice) {
        if(!choice) {
            this.engine.gotoScene(End);
        };

        // 📺 TV ON
        if(choice.action && choice.action === "on") {
            let messages = [
                "…hello?",
                "DON'T GO BELOW",
                "THE KEY IS NOT SAFE",
                "*static*",
                "it sees you",
                "you shouldn't be here"
            ];

            let msg = messages[Math.floor(Math.random() * messages.length)];
            this.engine.show("📺 " + msg);

            this.engine.gotoScene(Location, this.engine.currentKey);
            return;
        }

        // 📺 TV OFF
        if(choice.action && choice.action === "off") {
            this.engine.show("The screen goes dark.");
            this.engine.gotoScene(Location, this.engine.currentKey);
            return;
        }

        // normal movement
        this.engine.show("> " + choice.Text);
        this.engine.gotoScene(Location, choice.Target);
    }
}


class End extends Scene {
    create() {
        this.engine.show("<hr>");
        this.engine.show(this.engine.storyData.Credits);
    }
}

Engine.load(Start, 'myStory.json');