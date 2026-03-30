export const AUTH_MESSAGES = {
    REGISTER_SUCCESS: "Registration successful",
    LOGIN_SUCCESS: "Login successful",
    LOGOUT_SUCCESS: "Logout successful",
    INVALID_CREDENTIALS: "Invalid email or password",
    USER_NOT_FOUND: "User not found",
    EMAIL_EXISTS: "Email already exists",
    UNAUTHORIZED: "Unauthorized access",
    ACCOUNT_SUSPENDED: "Your account has been suspended"
};

export const BOOK_MESSAGES = {
    BOOK_CREATED: "Book created successfully",
    BOOK_UPDATED: "Book updated successfully",
    BOOK_DELETED: "Book deleted successfully",
    BOOK_NOT_FOUND: "Book not found",
    COPY_ADDED: "Copy added successfully",
    COPY_UPDATED: "Copy updated successfully",
    NO_COPIES_AVAILABLE: "No copies available"
};

export const TRANSACTION_MESSAGES = {
    BORROW_SUCCESS: "Book borrowed successfully",
    RETURN_SUCCESS: "Book returned successfully",
    RENEW_SUCCESS: "Book renewed successfully",
    TRANSACTION_NOT_FOUND: "Transaction not found",
    BOOK_NOT_AVAILABLE: "Book is not available for borrowing",
    MAX_BORROW_LIMIT: "You have reached maximum borrow limit",
    OVERDUE_BOOKS: "You have overdue books. Please return them first."
};