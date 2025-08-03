module.exports = {
    preset: "ts-jest",
    testEnvironment: "jsdom",
    moduleFileExtensions: ["ts", "tsx", "js", "jsx"],
    transform: {
        "^.+\\.(ts|tsx)$": "ts-jest",
    },
    testMatch: ["**/__tests__/**/*.ts?(x)", "**/?(*.)+(spec|test).ts?(x)"],
    setupFilesAfterEnv: ["@testing-library/jest-dom/extend-expect"],
    globals: {
        "ts-jest": {
            tsconfig: "tsconfig.json",
        },
    },
};