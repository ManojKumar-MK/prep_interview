export const mockQuants = [
  {
    id: "q1",
    title: "Speed Math 1",
    description: "A car travels 60km in 2 hours. What is its speed in km/h?",
    options: ["20", "30", "40", "60"],
    correctOptionIndex: 1,
    difficulty: "Easy",
    category: "Arithmetic Aptitude",
    explanation: "60 / 2 = 30"
  },
  {
    id: "q2",
    title: "Time and Work",
    description: "A can do a piece of work in 10 days and B in 15 days. Working together they take?",
    options: ["5 days", "6 days", "7 days", "8 days"],
    correctOptionIndex: 1,
    difficulty: "Medium",
    category: "Arithmetic Aptitude",
    explanation: "1/10 + 1/15 = 1/6"
  },
  {
    id: "q3",
    title: "Profit & Loss",
    description: "An item bought for $50 is sold for $60. Profit percentage?",
    options: ["10%", "15%", "20%", "25%"],
    correctOptionIndex: 2,
    difficulty: "Medium",
    category: "Arithmetic Aptitude",
    explanation: "(10/50)*100 = 20%"
  },
  {
    id: "q4",
    title: "Pipes and Cisterns",
    description: "Pipe A fills tank in 4 hrs pipe B in 6 hrs. Together?",
    options: ["2.4 hrs", "3 hrs", "4 hrs", "5 hrs"],
    correctOptionIndex: 0,
    difficulty: "Medium",
    category: "Arithmetic Aptitude",
    explanation: "1/4 + 1/6 = 5/12. So 12/5 = 2.4."
  },
  {
    id: "q5",
    title: "Bar Charts 1",
    description: "If total sales are 500 and Q1 is 20% what is Q1 sales?",
    options: ["50", "100", "150", "200"],
    correctOptionIndex: 1,
    difficulty: "Easy",
    category: "Data Interpretation",
    explanation: "0.2 * 500 = 100"
  },
  {
    id: "q6",
    title: "Pie Charts",
    description: "In a 360 degree chart if food is 90 degrees what percentage is food?",
    options: ["20%", "25%", "30%", "33%"],
    correctOptionIndex: 1,
    difficulty: "Easy",
    category: "Data Interpretation",
    explanation: "90/360 = 1/4 = 25%"
  },
  {
    id: "q7",
    title: "Blood Relations",
    description: "A is B's brother. C is A's mother. D is C's father. How is B related to D?",
    options: ["Grandson", "Granddaughter", "Grandchild", "Cannot be determined"],
    correctOptionIndex: 3,
    difficulty: "Hard",
    category: "Logical Reasoning",
    explanation: "B's exact gender is unknown from the prompt."
  },
  {
    id: "q8",
    title: "Syllogism",
    description: "All cats are dogs. Some dogs are rats.",
    options: ["No cat is rat", "Some cats are rats", "Both A and B", "None of the above"],
    correctOptionIndex: 3,
    difficulty: "Medium",
    category: "Logical Reasoning",
    explanation: "From standard reasoning logic."
  },
  {
    id: "q9",
    title: "Number Series",
    description: "What comes next: 2 4 8 16 ?",
    options: ["24", "30", "32", "64"],
    correctOptionIndex: 2,
    difficulty: "Easy",
    category: "Logical Reasoning",
    explanation: "Multiplication by 2."
  },
  {
    id: "q10",
    title: "Synonyms",
    description: "What is the synonym of 'Abundant'?",
    options: ["Scarce", "Plentiful", "Rare", "Short"],
    correctOptionIndex: 1,
    difficulty: "Easy",
    category: "Verbal Ability",
    explanation: "Plentiful means lots."
  },
  {
    id: "q11",
    title: "Speed Math 2",
    description: "What is 25% of 400?",
    options: ["50", "75", "100", "125"],
    correctOptionIndex: 2,
    difficulty: "Easy",
    category: "Speed Math",
    explanation: "0.25 * 400 = 100"
  },
  {
    id: "q12",
    title: "Probability 1",
    description: "What is the probability of rolling a sum of 7 with two six-sided dice?",
    options: ["1/6", "1/12", "1/36", "1/8"],
    correctOptionIndex: 0,
    difficulty: "Medium",
    category: "Probability",
    explanation: "There are 6 combinations out of 36."
  },
  {
    id: "q13",
    title: "C Programming",
    description: "What does malloc() return on failure?",
    options: ["NULL", "0", "-1", "Garbage"],
    correctOptionIndex: 0,
    difficulty: "Easy",
    category: "C Programming",
    explanation: "malloc returns a NULL pointer if memory allocation fails."
  }
];

export const mockDsa = [
  {
    id: "two-sum",
    title: "Two Sum",
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution.\n\nExample:\nInput: nums = [2,7,11,15], target = 9\nOutput: [0,1]",
    difficulty: "Easy",
    category: "Arrays",
    testCases: [
      { input: "2 7 11 15\n9", expectedOutput: "0 1" },
      { input: "3 2 4\n6", expectedOutput: "1 2" }
    ],
    starterCode: {
      javascript: `// Read inputs from stdin\nconst fs = require('fs');\nconst input = fs.readFileSync('/dev/stdin', 'utf-8').trim().split('\\n');\nconst nums = input[0].split(' ').map(Number);\nconst target = Number(input[1]);\n\nfunction twoSum(nums, target) {\n  // Your logic here\n  \n}\n\n// Print output mapping e.g. console.log(result.join(' '));`,
      python: `import sys\ninput_data = sys.stdin.read().splitlines()\nif len(input_data) >= 2:\n    nums = list(map(int, input_data[0].split()))\n    target = int(input_data[1])\n\n    def twoSum(nums, target):\n        # Your logic here\n        pass\n\n    # result = twoSum(nums, target)\n    # print(f"{result[0]} {result[1]}")`
    }
  },
  {
    id: "reverse-string",
    title: "Reverse String",
    description: "Write a function that reverses a string.\n\nExample:\nInput: 'hello'\nOutput: 'olleh'",
    difficulty: "Easy",
    category: "Strings",
    testCases: [
      { input: "hello", expectedOutput: "olleh" },
      { input: "interview", expectedOutput: "weivretni" }
    ],
    starterCode: {
      javascript: `const fs = require('fs');\nconst input = fs.readFileSync('/dev/stdin', 'utf-8').trim();\n\nfunction reverseString(s) {\n  // Your code here\n}\n\nconsole.log(reverseString(input));`,
      python: `import sys\ns = sys.stdin.read().strip()\n\ndef reverseString(s):\n    return s[::-1]\n\nprint(reverseString(s))`
    }
  },
  {
    id: "fizz-buzz",
    title: "FizzBuzz",
    description: "Given an integer `n`, return a string array where:\n- 'FizzBuzz' if i is divisible by 3 and 5.\n- 'Fizz' if i is divisible by 3.\n- 'Buzz' if i is divisible by 5.\n- i (as string) if none of the above are true.\n\nFor this exercise, just print the results for 1 to n separated by spaces.",
    difficulty: "Easy",
    category: "Math",
    testCases: [
      { input: "5", expectedOutput: "1 2 Fizz 4 Buzz" },
      { input: "15", expectedOutput: "1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz" }
    ],
    starterCode: {
      javascript: `const fs = require('fs');\nconst n = parseInt(fs.readFileSync('/dev/stdin', 'utf-8').trim());\n\nfunction fizzBuzz(n) {\n  let res = [];\n  for(let i=1; i<=n; i++) {\n    if(i%15===0) res.push("FizzBuzz");\n    else if(i%3===0) res.push("Fizz");\n    else if(i%5===0) res.push("Buzz");\n    else res.push(i.toString());\n  }\n  return res.join(" ");\n}\n\nconsole.log(fizzBuzz(n));`,
      python: `import sys\nn = int(sys.stdin.read().strip())\n\ndef fizzBuzz(n):\n    res = []\n    for i in range(1, n+1):\n        if i%15==0: res.append("FizzBuzz")\n        elif i%3==0: res.append("Fizz")\n        elif i%5==0: res.append("Buzz")\n        else: res.append(str(i))\n    return " ".join(res)\n\nprint(fizzBuzz(n))`
    }
  },
  {
    id: "palindrome-check",
    title: "Palindrome Check",
    description: "Check if a given string is a palindrome (reads same forward and backward).\n\nOutput 'true' or 'false'.",
    difficulty: "Easy",
    category: "Strings",
    testCases: [
      { input: "racecar", expectedOutput: "true" },
      { input: "hello", expectedOutput: "false" }
    ],
    starterCode: {
      javascript: `const fs = require('fs');\nconst input = fs.readFileSync('/dev/stdin', 'utf-8').trim();\n\nfunction isPalindrome(s) {\n  return s === s.split('').reverse().join('');\n}\n\nconsole.log(isPalindrome(input));`,
      python: `import sys\ns = sys.stdin.read().strip()\n\ndef isPalindrome(s):\n    return str(s == s[::-1]).lower()\n\nprint(isPalindrome(s))`
    }
  }
];

