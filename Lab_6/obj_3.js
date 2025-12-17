const post = {
    author: "John",
    postId: 23,
    comments: [
        {
            userId: 10,
            userName: "Alex",
            text: "lorem ipsum",
            rating: {
                likes: 10,
                dislikes: 2
            }
        },
        {
            userId: 5,
            userName: "Jane",
            text: "lorem ipsum 2",
            rating: {
                likes: 3,
                dislikes: 1
            }
        }
    ]
};

function updatePost(postObj, newPostId, newLikes, newUserName) {
    postObj.postId = newPostId;
    postObj.comments[0].rating.likes = newLikes;
    postObj.comments[1].userName = newUserName;
    console.log('Объект обновлён:', postObj);
}

updatePost(post, 50, 999, 'Elena');