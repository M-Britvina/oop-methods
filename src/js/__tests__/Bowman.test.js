import Bowman from "../characters/Bowman";
import { BOWMAN } from "../characters/CharacterTypes";

test("Создание персонажа Лучника", () => {
    const character = new Bowman("Иван");
    expect(character).toEqual({name: "Иван", type: BOWMAN, health: 100, level: 1, attack: 25, defence: 25});
});

test("Поднимаем уровень", () => {
    const character = new Bowman("Иван");
    character.health = 50;
    character.levelUp();
    expect(character).toEqual({name: "Иван", type: BOWMAN, health: 100, level: 2, attack: 30, defence: 30});
});

test("Пытаемся поднять уровень мертвому", () => {
    const character = new Bowman("Иван");
    character.health = 0;    
    expect(() => character.levelUp()).toThrow("Нельзя поднять уровень умершему");
});

test("Получаем урон", () => {
    const character = new Bowman("Иван");
    character.damage(50);
    expect(character).toEqual({name: "Иван", type: BOWMAN, health: 62.5, level: 1, attack: 25, defence: 25});
});

test("Пытаемся получить урон мертвому", () => {
    const character = new Bowman("Иван");
    character.health = 0;    
    expect(() => character.damage(50)).toThrow("Нельзя нанести урон умершему");
});
