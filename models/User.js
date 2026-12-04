const { ObjectId } = require("mongodb");

const createUser = async (userData) => {

    const db = require("../config/db").getDB();

    const user = {
        username: userData.username,
        email: userData.email.toLowerCase(),
        password: userData.password,
        role: userData.role || "user",
        createdAt: new Date()
    };

    const result = await db.collection("users").insertOne(user);

    return {
        _id: result.insertedId,
        username: user.username,
        email: user.email,
        role: user.role
    };
};

const findUserByEmail = async (email) => {

    const db = require("../config/db").getDB();

    return await db.collection("users").findOne({
        email: email.toLowerCase()
    });
};

const findUserById = async (id) => {

    const db = require("../config/db").getDB();

    if (!ObjectId.isValid(id)) {
        return null;
    }

    return await db.collection("users").findOne({
        _id: new ObjectId(id)
    });
};

module.exports = {
    createUser,
    findUserByEmail,
    findUserById
};