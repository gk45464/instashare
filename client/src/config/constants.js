/**
 *
 * @author Anass Ferrak aka " TheLordA " <an.ferrak@gmail.com>
 * GitHub repo: https://github.com/TheLordA/InstaShare
 *
 */

/**
 *  This File will Contains all Constants Used in the whole
 *  Client Code In order to make it more Cleaner
 */

// This is the config used in order to send
// our token with Axios requests
export const config = (jwt) => {
	return {
		headers: {
			Authorization: "Bearer " + jwt,
		},
	};
};

/**
 * EndPoints of the API used in the code
 */

// CreatePost Screen
export const CREATE_POST_URL = `http://localhost:3001/createpost`;

// Home Screen
export const ALL_POST_URL = `http://localhost:3001/allpost`;

// Login Screen
export const LOGIN_URL = `http://localhost:3001/signin`;

// NewPassword Screen
export const NEW_PWD_URL = `http://localhost:3001/new-pwd`;

// Profile Screen
export const MY_POST_URL = `http://localhost:3001/mypost`;
export const MY_BOOKMARKS_URL = `http://localhost:3001/bookmarks`;

// ResetPassword Screen
export const RESET_PWD_URL = `http://localhost:3001/reset-pwd`;

// SignUp Screen
export const SIGNUP_URL = `http://localhost:3001/signup`;

// SubscribePosts Screen
export const SUB_POST_URL = `http://localhost:3001/subspost`;

// Home Screen - Additional endpoints
export const LIKE_URL = `http://localhost:3001/like`;
export const UNLIKE_URL = `http://localhost:3001/Unlike`;
export const BOOKMARK_POST_URL = `http://localhost:3001/bookmark-post`;
export const REMOVE_BOOKMARK_URL = `http://localhost:3001/remove-bookmark`;
export const COMMENT_URL = `http://localhost:3001/comment`;
export const DELETE_POST_URL = `http://localhost:3001/deletepost/`;
