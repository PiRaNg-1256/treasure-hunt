"""Makes your final code from your GitHub username and the four clues.

How the code is made:
1. The username is in small letters. The clues are in capital letters.
   There are no spaces before or after them.
2. They are joined with "|" in this order: username, clue 1, clue 2, clue 3, clue 4.
3. The SHA-256 hash of that text is taken.
4. The code is the first 8 characters of the hash, in capital letters,
   with "-" in the middle. Example: A1B2-C3D4

This script has 3 bugs. It gives you a code only after the sample below is right.
Do not change the sample.
"""
import hashlib

SAMPLE_USERNAME = "Octocat"
SAMPLE_CLUES = ["ALPHA-111", "BRAVO-222", "DELTA-333", "GAMMA-444"]
SAMPLE_CODE = "5B20-E51B"


def make_code(username, clues):
    parts = [username.strip().lower()]
    for number in range(0, len(clues)):
        parts.append(clues[number].strip().upper())
    digest = hashlib.sha256("|".join(parts).encode()).hexdigest()
    return f"{digest[0:4]}-{digest[4:8]}".upper()


def main():
    result = make_code(SAMPLE_USERNAME, SAMPLE_CLUES)
    if result != SAMPLE_CODE:
        print(f"Sample is wrong. Expected {SAMPLE_CODE}, got {result}.")
        print("There is still a bug in this script.")
        return

    print("Sample is right.")
    username = input("GitHub username: ")
    clues = [input(f"Clue {number}: ") for number in range(1, 5)]
    print("Your final code:", make_code(username, clues))


if __name__ == "__main__":
    main()
