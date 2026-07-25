"""
Simple Tic Tac Toe game for two players in the terminal.
Player X goes first, then players alternate until someone wins or the board is full.
"""


def print_board(board):
    """Display the 3x3 board with row and column numbers for reference."""
    print("\n    0   1   2")  # Column labels help the user pick a spot
    for row_index, row in enumerate(board):
        # Show each row as: "0 | X | O |   |" with row number on the left
        cells = " | ".join(cell if cell else " " for cell in row)
        print(f"  {row_index} | {cells} |")
        if row_index < 2:
            print("  ---+---+---+---")  # Horizontal divider between rows


def check_winner(board, player):
    """
    Return True if the given player has three in a row.
    Checks all rows, columns, and both diagonals.
    """
    # Check every row for three matching symbols
    for row in board:
        if all(cell == player for cell in row):
            return True

    # Check every column (same index in each row)
    for col in range(3):
        if all(board[row][col] == player for row in range(3)):
            return True

    # Check top-left to bottom-right diagonal
    if all(board[i][i] == player for i in range(3)):
        return True

    # Check top-right to bottom-left diagonal
    if all(board[i][2 - i] == player for i in range(3)):
        return True

    return False


def board_full(board):
    """Return True when every cell is filled (no empty spaces left)."""
    return all(cell for row in board for cell in row)


def get_move(board, player):
    """
    Ask the current player for a row and column (0-2).
    Keep asking until they enter valid, empty coordinates.
    """
    while True:
        try:
            # Read two numbers separated by a space, e.g. "1 2"
            row, col = map(int, input(f"Player {player}, enter row and column (0-2): ").split())
        except ValueError:
            # User typed letters or wrong format
            print("Please enter two numbers like: 1 2")
            continue

        # Coordinates must be 0, 1, or 2
        if row not in range(3) or col not in range(3):
            print("Row and column must each be 0, 1, or 2.")
            continue

        # That spot must still be empty
        if board[row][col]:
            print("That cell is already taken. Pick another.")
            continue

        return row, col


def play():
    """Run one full game from start to win or draw."""
    # Empty board: list of three rows, each row has three empty strings
    board = [["", "", ""] for _ in range(3)]
    current_player = "Y"  # X always starts

    print("Welcome to Tic Tac Toe!")
    print("Enter row and column (0-2) to place your mark.")

    while True:
        print_board(board)
        row, col = get_move(board, current_player)
        board[row][col] = current_player  # Place the mark

        if check_winner(board, current_player):
            print_board(board)
            print(f"Player {current_player} wins!")
            break

        if board_full(board):
            print_board(board)
            print("It's a draw!")
            break

        # Switch turns: X -> O, O -> X
        current_player = "O" if current_player == "Y" else "Y"


if __name__ == "__main__":
    play()
