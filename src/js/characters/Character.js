import { TYPES } from "./CharacterTypes";

export default class Character {

    constructor(name, type) {
        if (typeof(name) !== "string" || name.length < 2 || name.length > 10) {
            throw new Error("Имя должно быть строкой длины от 2 до 10");
        }
        if (!TYPES.includes(type)) {
            throw new Error("Имя должно быть одним из: " + TYPES);
        }
        
        this.name = name;
        this.type = type;
        this.health = 100;
        this.level = 1;
    }

    levelUp() {
        if (this.health === 0) {
            throw new Error("Нельзя поднять уровень умершему");
        }
        this.level++;
        this.attack *= 1.2;
        this.defence *= 1.2;
        this.health = 100;
    }

    damage(points) {
        if (this.health <= 0) {
            throw new Error("Нельзя нанести урон умершему");
        }
        this.health -= points * (1 - this.defence / 100);
    }

}
