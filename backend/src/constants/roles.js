export const ROLES = {
    MEMBER: "member",
    LIBRARIAN: "librarian",
    ADMIN: "admin"
};

export const ROLE_HIERARCHY = {
    [ROLES.MEMBER]: 1,
    [ROLES.LIBRARIAN]: 2,
    [ROLES.ADMIN]: 3
};

export const PERMISSIONS = {
    [ROLES.MEMBER]: [
        "view_books",
        "borrow_books",
        "return_books",
        "reserve_books",
        "view_own_transactions",
        "write_reviews"
    ],
    [ROLES.LIBRARIAN]: [
        "view_books",
        "manage_books",
        "manage_copies",
        "process_borrow",
        "process_return",
        "manage_users",
        "view_all_transactions",
        "manage_fines",
        "generate_reports"
    ],
    [ROLES.ADMIN]: [
        "view_books",
        "manage_books",
        "manage_copies",
        "process_borrow",
        "process_return",
        "manage_users",
        "view_all_transactions",
        "manage_fines",
        "generate_reports",
        "manage_librarians",
        "configure_system",
        "view_audit_logs"
    ]
};