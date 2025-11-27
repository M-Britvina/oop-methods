import Zombie from "../characters/Zombie";
import { ZOMBIE } from "../characters/CharacterTypes";

test("Создание персонажа Зомби", () => {
    const character = new Zombie("Рома");
    expect(character).toEqual({name: "Рома", type: ZOMBIE, health: 100, level: 1, attack: 40, defence: 10});
});

test("Поднимаем уровень", () => {
    const character = new Zombie("Рома");
    character.health = 50;
    character.levelUp();
    expect(character).toEqual({name: "Рома", type: ZOMBIE, health: 100, level: 2, attack: 48, defence: 12});
});

test("Пытаемся поднять уровень мертвому", () => {
    const character = new Zombie("Рома");
    character.health = 0;    
    expect(() => character.levelUp()).toThrow("Нельзя поднять уровень умершему");
});

test("Получаем урон", () => {
    const character = new Zombie("Рома");
    character.damage(50);
    expect(character).toEqual({name: "Рома", type: ZOMBIE, health: 55, level: 1, attack: 40, defence: 10});
});

test("Пытаемся получить урон мертвому", () => {
    const character = new Zombie("Рома");
    character.health = 0;    
    expect(() => character.damage(50)).toThrow("Нельзя нанести урон умершему");
});
