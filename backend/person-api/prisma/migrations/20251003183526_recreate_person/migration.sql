-- CreateTable
CREATE TABLE "Person" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "age" TEXT NOT NULL,
    "cpf" TEXT NOT NULL,
    "dateBirth" DATETIME NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL
);
