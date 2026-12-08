import time
import argparse

def parse_input():
    parser = argparse.ArgumentParser()

    parser.add_argument(
        '--round',
        type=int,
        reuired=True,
        help='number of round for the program to run'
    )
    args = parser.parse_args()
    return args

if __name__ == "__main__":
    input_v = parse_input()
    
    for i in range(50):
        time.sleep(1)
        print(f'XXX{i}XXX')