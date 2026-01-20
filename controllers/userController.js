const userModel = require("../models/userModel")

exports.fetchData = async (req, res) => {
    try {
        const data = await userModel.find({});
        if (data.length === 0) {
            return res.status(404).json({ message: 'No Users in your Database!' })
        }
        res.status(200).json({
            message: 'data Successfully fetched!',
            data
        })
    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error!' }),
            error
    }
}

exports.create = async (req, res) => {
    try {
        const { name, age, email } = req.body;

        if (!name || !age || !email) {
            return res.status(400).json({ message: 'All fields are required!' })
        }

        const newData = await userModel.create({
            name, age, email
        })
        res.status(201).json({
            message: 'Data created Successfully',
            newData
        })

    } catch (error) {
        // console.log('create user Error', error)
        res.status(500).json({
            message: 'Internal Server Error!',
            error
        })
    }
}

exports.updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({ message: 'Invalid Id' })
        }
        const existingUser = await userModel.findById({ _id: id });
        if (!existingUser) {
            return res.status(404).json({ message: 'User Not Found!' });
        }
        const updateUser = await userModel.findByIdAndUpdate(id, req.body, { new: true });
        res.status(201).json(updateUser);
    } catch (error) {
        res.status(500).json({
            message: 'Internal Server Error',
        })
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({ message: 'Invalid Id' })
        }
        const existingUser = await userModel.findOne({ _id: id });
        if (!existingUser) {
            return res.status(404).json({ message: 'User Not found!' })
        }
        await userModel.findByIdAndDelete(id);
        res.status(200).json({ message: 'User Deleted Successfully' });
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'Internal Server Error!',
        })
    }
}