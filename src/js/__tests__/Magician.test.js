import Magician from "../characters/Magician";
import { MAGICIAN } from "../characters/CharacterTypes";

test("Создание персонажа Волшебника", () => {
    const character = new Magician("Вася");
    expect(character).toEqual({name: "Вася", type: MAGICIAN, health: 100, level: 1, attack: 10, defence: 40});
});

test("Поднимаем уровень", () => {
    const character = new Magician("Тарас");
    character.health = 50;
    character.levelUp();
    expect(character).toEqual({name: "Тарас", type: MAGICIAN, health: 100, level: 2, attack: 12, defence: 48});
});

test("Пытаемся поднять уровень мертвому", () => {
    const character = new Magician("Тарас");
    character.health = 0;    
    expect(() => character.levelUp()).toThrow("Нельзя поднять уровень умершему");
});

test("Получаем урон", () => {
    const character = new Magician("Тарас");
    character.damage(50);
    expect(character).toEqual({name: "Тарас", type: MAGICIAN, health: 70, level: 1, attack: 10, defence: 40});
});

test("Пытаемся получить урон мертвому", () => {
    const character = new Magician("Тарас");
    character.health = 0;    
    expect(() => character.damage(50)).toThrow("Нельзя нанести урон умершему");
});
