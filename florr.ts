import open from "open";

export declare enum MobType {

};

class User {
    id: string;
    rift: boolean;

    constructor(id: string) {
        this.id = id;
        this.rift = false;
    }

    public toggleRift() {
        this.rift = !this.rift;
    }
};

const users: User[] = [];

function findOrCreateUser(id: string) {
    for (let user of users) {
        if (user.id === id)
            return user;
    }

    // Doesn't exist, create a new user
    users.push(new User(id));
    return users[users.length - 1];
}

export function toggleRift(id: string) {
    findOrCreateUser(id).toggleRift();
}

export function turnOnRift(id: string) {
    findOrCreateUser(id).rift = true;
}

export function turnOffRift(id: string) {
    findOrCreateUser(id).rift = false;
}

class RiftEvent {
    server: string;
    playerCount: number;

    constructor(server: string, playerCount: number) {
        this.server = server;
        this.playerCount = playerCount;
    }
};

const dataSource = open("https://mobs.ashish.top/");

function notifyRift(event: RiftEvent) {
    for (let user of users) {

    }
}
