const mongoose = require('mongoose');


const User =require('../models/User')

const bcrypt=require("bcrypt");

const jwt = require('jsonwebtoken');

// @desc  Register a new User

// @route  POST /api/users/register

// @access  Public


const registerUser = async (req,res)=>{
    try{
        const {name,email,password} = req.body;

        if (!name || !email || !password){
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields: name,email and password'
            });
        }

        const existingUser = await User.findOne({email});

        if (existingUser){
            return res.status(400).json({
                success: false,
                message: 'User with this email already exists'
            })
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        })

        newUser.password = undefined;

        
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: newUser
        })


    }
    catch(err){
        res.status(500).json({
            success: false,
            message : 'Server error during registeration',
            error: err.message
        })
    }
}





const loginUser = async (req,res)=>{
    try{
        const {email,password} = req.body;
        
        if (!email || !password){
            return res.status(400).json({
                success: false,
                message: 'Fields email and password are required'
            })
        }
        
        const user = await User.findOne({email}).select('+password');
        
        if (!user){
            return res.status(404).json({
                success: false,
                message : 'Invalid email or password'
            })
        }
        
        const isMatched = await bcrypt.compare(password,user.password);
        
        if (!isMatched){
            return res.status(404).json({
                success: false,
                message : 'Invalid email or password'
            })
            
        }
        
        const token = jwt.sign({
            id: user._id
        },process.env.JWT_KEY)
        
        res.status(200).json({
            success: true,
            token,
            message: "User login successfull",
            data: {
                name: user.name,
                email: user.email
            }
        })
    }
    catch(err){
        res.status(500).json({
            success: false,
            message : "Server error during login",
            error: err.message
        })
    }
}

// @desc    Get all users
// @route   GET /api/users
// @access  Public (will be protected later with auth)

const getAllUsers = async (req,res)=>{
    try{
        //fetch all users excluding password field
        const users = await User.find().select('-password');   //even if no users exists, it will return an empty array, not null or an error, thats why no need to check

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        })


    }
    catch(err){
          res.status(500).json({
            success: false,
            message: 'Error fetching users',
            error: err.message
        });
    }
}



// @desc    Get single user by ID
// @route   GET /api/users/:id
// @access  Public (will be protected later)



const getUserById = async (req,res)=>{
    try{
        const {id} = req.params.id;

        if(!mongoose.Schema.Types.ObjectId.isValid(id)){
            res.status(400).json({
                success: false,
                message: 'Invalid id format'
            })
        }
        // find user by id excluding password
        const user = await User.findById(id).select('-password');

        // check if user exists, because if no user is there with that id, it return null, so we have to check for it 

        if(!user){
             return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: false,
            data: user
        })


    }
    catch(err){
         res.status(500).json({
            success: false,
            message: 'Error fetching user',
            error: err.message
        });
    }
}

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private (will add auth later)

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    // Find user
    const user = await User.findByIdAndUpdate(id,{name,email},{new:true});

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Remove password from response
    user.password = undefined;

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating user',
      error: error.message
    });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private (will add auth later)

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete user
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting user',
      error: error.message
    });
  }
};


module.exports={
    registerUser,
    loginUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
}

