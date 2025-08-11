const User = require("../models/User");

exports.followUser = async (req, res) => {
  try {
    const userIdToFollow = req.params.id; 
    const currentUserId = req.user.id;

    if(userIdToFollow === currentUserId)
      return res.status(400).json({ msg: "Cannot follow yourself" });

    const userToFollow = await User.findById(userIdToFollow);
    const currentUser = await User.findById(currentUserId);

    if(!userToFollow) return res.status(404).json({ msg: "User not found" });

    
    if(currentUser.following.includes(userIdToFollow)) {
      return res.status(400).json({ msg: "Already following" });
    }

    currentUser.following.push(userIdToFollow);
    userToFollow.followers.push(currentUserId);

    await currentUser.save();
    await userToFollow.save();

    res.json({ msg: "Followed user successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.unfollowUser = async (req, res) => {
  try {
    const userIdToUnfollow = req.params.id;
    const currentUserId = req.user.id;

    if(userIdToUnfollow === currentUserId)
      return res.status(400).json({ msg: "Cannot unfollow yourself" });

    const userToUnfollow = await User.findById(userIdToUnfollow);
    const currentUser = await User.findById(currentUserId);

    if(!userToUnfollow) return res.status(404).json({ msg: "User not found" });

    if(!currentUser.following.includes(userIdToUnfollow)) {
      return res.status(400).json({ msg: "Not following this user" });
    }

    currentUser.following = currentUser.following.filter(
      id => id.toString() !== userIdToUnfollow
    );
    userToUnfollow.followers = userToUnfollow.followers.filter(
      id => id.toString() !== currentUserId
    );

    await currentUser.save();
    await userToUnfollow.save();

    res.json({ msg: "Unfollowed user successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
