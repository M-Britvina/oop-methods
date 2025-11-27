import Daemon from "../characters/Daemon";
import { DAEMON }from "../characters/CharacterTypes";

test("Создание персонажа Демона", () => {
    const character = new Daemon("Тарас");
    expect(character).toEqual({name: "Тарас", type: DAEMON, health: 100, level: 1, attack: 10, defence: 40});
});

test("Поднимаем уровень", () => {
    const character = new Daemon("Тарас");
    character.health = 50;
    character.levelUp();
    expect(character).toEqual({name: "Тарас", type: DAEMON, health: 100, level: 2, attack: 12, defence: 48});
});

test("Пытаемся поднять уровень мертвому", () => {
    const character = new Daemon("Тарас");
    character.health = 0;    
    expect(() => character.levelUp()).toThrow("Нельзя поднять уровень умершему");
});

test("Получаем урон", () => {
    const character = new Daemon("Тарас");
    character.damage(50);
    expect(character).toEqual({name: "Тарас", type: DAEMON, health: 70, level: 1, attack: 10, defence: 40});
});

test("Пытаемся получить урон мертвому", () => {
    const character = new Daemon("Тарас");
    character.health = 0;    
    expect(() => character.damage(50)).toThrow("Нельзя нанести урон умершему");
});
