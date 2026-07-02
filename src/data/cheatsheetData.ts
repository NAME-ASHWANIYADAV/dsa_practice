import { Question, Topic } from "../types";

export const TOPICS: Topic[] = [
  { id: "arrays_matrix", name: "Arrays & Matrix", icon: "Layers", questionCount: 12 },
  { id: "arrays_advanced", name: "Arrays Advanced", icon: "Grid", questionCount: 7 },
  { id: "linked_lists", name: "Linked Lists", icon: "Link", questionCount: 10 },
  { id: "two_pointers", name: "Two Pointers & Greedy", icon: "GitCommit", questionCount: 5 },
  { id: "recursion_backtracking", name: "Recursion & Backtracking", icon: "GitPullRequest", questionCount: 7 },
  { id: "binary_search", name: "Binary Search", icon: "Search", questionCount: 3 },
  { id: "heaps_stacks", name: "Heaps & Stacks", icon: "Database", questionCount: 10 },
  { id: "strings", name: "Strings", icon: "FileText", questionCount: 11 },
  { id: "trees_bst", name: "Trees & BST", icon: "GitFork", questionCount: 30 },
  { id: "graphs", name: "Graphs", icon: "Network", questionCount: 8 },
  { id: "dynamic_programming", name: "Dynamic Programming", icon: "TrendingUp", questionCount: 10 },
  { id: "trie", name: "Trie", icon: "Cpu", questionCount: 6 },
  { id: "algorithms", name: "Algorithms", icon: "Code", questionCount: 4 },
];

// Helper to construct highly realistic topic-specific content for generated questions
function generateTopicContent(topicId: string, qId: string, title: string, subtitle: string) {
  let recognition = "";
  let brainFlow = "";
  let coreLogic = "";
  let memoryTrick = "";
  let interviewExplanation = "";
  let edgeCases: string[] = [];
  let time = "O(N)";
  let space = "O(1)";

  switch (topicId) {
    case "arrays_matrix":
      recognition = `Jaise hi question mein Array elements ke pairs, elements ko shift/rotate karne, ya Matrix coordinate traversals ki baat ho, toh linear scan ya pointers ke baare mein socho.`;
      brainFlow = `Pehle Brute Force socho: O(N²) nested loops standard hain → Phir optimize karne ke liye: Sorted hai toh Two Pointers lagao ya indices map karne ke liye HashMap use karo.`;
      coreLogic = `HashMap store karke hum complementary values ko O(1) time mein look up kar sakte hain. Matrix ke case mein row aur col indices ko track karke unhein swap/set karo.`;
      memoryTrick = `💡 Array/Matrix Trick: "Ghar ki windows" ya "Two friends walking from ends to meet". Jo element check ho chuka hai, use mark kar do ya hash map mein daal do taaki dobara scan na karna pade.`;
      interviewExplanation = `"First, I would explain the brute force O(N²) solution using nested loops. Then, to optimize, I'll trade some memory for speed by storing elements in a hash map, which reduces the lookup time to O(1) and overall time complexity to O(N)."`;
      edgeCases = ["Array of size < 2", "All negative numbers", "Duplicate target matches", "Integer overflow during sum"];
      time = "O(N)";
      space = "O(N)";
      break;

    case "arrays_advanced":
      recognition = `Kuch special array questions mein contiguous subsegments, subarrays ke intervals, ya mathematical characteristics (jaise XOR) ki counting puchi jati hai.`;
      brainFlow = `Kadane's Algorithm ki tarah current state variable ko run-time pe evaluate karo → prefix sum technique use karke previous frequencies track karo.`;
      coreLogic = `Prefix XOR ya prefix Sum concept: dynamic map maintain karo jo past calculated value frequencies ko save karta hai.`;
      memoryTrick = `💡 Advanced Array Trick: "Pichli history track karo." Agar aggregate sum 'S' hai aur past mein 'S - target' mila hai, toh beech ka subarray target hai!`;
      interviewExplanation = `"I will use the Prefix Sum / XOR pattern. By keeping track of prefix aggregates in a HashMap, we can determine if a subsegment sums to the target in constant time."`;
      edgeCases = ["Array with all zeroes", "Target not found in any subarray", "Subarray spanning the entire input length"];
      time = "O(N log N)";
      space = "O(N)";
      break;

    case "linked_lists":
      recognition = `Linked List nodes ko reverse karna, loop identify karna, intersection nikalna, ya sorting linked components. Linked list pointers standard pointer reference handling check karte hain.`;
      brainFlow = `Hamesha dummy nodes aur temporary pointer variables banayo taaki original connection break na ho. Do pointers standard hain: slow aur fast.`;
      coreLogic = `Iterative pointer manipulation: current, previous aur next references ko safe pointers mein update karte hue nodes rearrange karein.`;
      memoryTrick = `💡 Linked List Trick: "Slow and Fast runner on track." Agar loop hoga toh Fast, Slow ko lap kar dega aur dono meet karenge. Reverse ke liye teen pointers track par rakh: Prev, Curr, Next!`;
      interviewExplanation = `"I will use a two-pointer approach (Slow and Fast runner) to detect a loop. If a loop exists, they will eventually meet. To reverse, I'll manipulate the next pointers iteratively without creating new nodes."`;
      edgeCases = ["List is empty (null)", "List has only 1 node", "Loop exists on the head node", "Cycle-free linear list"];
      time = "O(N)";
      space = "O(1)";
      break;

    case "two_pointers":
      recognition = `Sorted arrays mein pairs, boundary contractions, ya maximum intervals/activities coordinate karni hain toh Two Pointers aur Greedy intervals matching fit hote hain.`;
      brainFlow = `Sort coordinates first (if unsorted) → left aur right ends pe markers set karo → conditions ke mutabik unhein centralize converge karo.`;
      coreLogic = `Greedy choice property: choose the element that finishes earliest or holds the maximum local capacity to guarantee the global optimum.`;
      memoryTrick = `💡 Two Pointer/Greedy Trick: "Dono ends se center ki taraf aana." Window tab tak badhao jab tak constraint valid hai, phir greedily contract karo or move pointers.`;
      interviewExplanation = `"By sorting the intervals/elements, we can make locally optimal decisions that yield a global optimal solution. We use pointers converging from both ends to balance current calculations."`;
      edgeCases = ["No overlapping intervals found", "Pointers crossing index limits", "Empty elements input", "All elements have identical weight/intervals"];
      time = "O(N log N)";
      space = "O(1)";
      break;

    case "recursion_backtracking":
      recognition = `All combinations, paths explore karna, puzzles solve karna, permutations search karna, state exploration with undo mechanics.`;
      brainFlow = `Decision Tree banao → parameters state maintain karo → Base case identify karo → Recursive call karo → Backtrack karke changes roll back (undo) karo.`;
      coreLogic = `Exploration pattern: we place an element, explore all possibilities recursively from that choice, and then remove the element to explore other choices.`;
      memoryTrick = `💡 Backtracking Trick: "Take, Don't Take (Pick/Non-Pick) tree structure." Explore karo, agar target na mile, toh pichli step par wapas jao aur dursa path select karo.`;
      interviewExplanation = `"I will model this as a state-space tree. I'll recursively check if placing a value is valid, and if so, continue down that path. If we reach a dead end, we backtrack by undoing our choice."`;
      edgeCases = ["No solution exists", "Duplicate elements leading to duplicate states", "Maximum recursion depth limit", "Empty starter collection"];
      time = "O(2^N) or O(N!)";
      space = "O(N) recursion stack";
      break;

    case "binary_search":
      recognition = `Sorted search space, continuous range, maximize minimum or minimize maximum limits, partition elements searching.`;
      brainFlow = `Define low index and high index bounds → calculate mid → compare mid with target or check feasibility function → discard half of search space.`;
      coreLogic = `Instead of linear scan O(N), repeatedly half the candidate numbers space based on ordering characteristics. Even un-sorted space like peak elements can use binary partition.`;
      memoryTrick = `💡 Binary Search Trick: "Guess index, eliminate left or right." Har step mein range 50% choti hoti hai, jaise dictionary mein word search karna!`;
      interviewExplanation = `"Since the space is sorted or partitioned, I can evaluate the middle element. Depending on the condition, I can safely eliminate half of the search range in O(1) time, yielding O(log N) complexity."`;
      edgeCases = ["Single element array", "Target element lies outside array range", "Duplicated boundary values", "Search space has negative elements"];
      time = "O(log N)";
      space = "O(1)";
      break;

    case "heaps_stacks":
      recognition = `Priority, sliding maximums, next greater elements, dynamic sorting lookup, min/max frequency bounds, order evaluation.`;
      brainFlow = `Dynamic min/max tracking? Heap. Order of evaluation processing (LIFO/FIFO)? Stack. Use monotonic stacks for searching larger/smaller neighbor sequences.`;
      coreLogic = `Stack maintains elements in a monotonic ordered sequence. Heap uses a binary tree structure inside array representation to keep root as minimum/maximum.`;
      memoryTrick = `💡 Stack/Heap Trick: "Canteen plates setup (Stack)." Jo last entered, woh pehle process. Heap means "VIP counter queue" - highest priority is always served first!`;
      interviewExplanation = `"To achieve linear time complexity for next greater queries, we maintain a monotonic stack of indices. For dynamic priority lookups, a Heap guarantees retrieval in O(log K) instead of O(K)."`;
      edgeCases = ["Stack underflow / Empty stack checks", "Duplicate elements with same priority", "Window size larger than array length", "All descending or ascending array values"];
      time = "O(N)";
      space = "O(N)";
      break;

    case "strings":
      recognition = `Anagrams, string conversions, sliding substring patterns, character mappings, string reversals or palindrome matching.`;
      brainFlow = `Frequency mapping of 26 letters using primitive integer arrays → Two pointers for expansion matching → Rolling hashing logic for text indices.`;
      coreLogic = `Use sliding window to match substrings. Count character matching frequencies in fixed arrays to speed up matching from O(N) to O(1) space.`;
      memoryTrick = `💡 String Trick: "26 size integer map." Characters ko hash map ki jagah 26 characters direct bucket matching array mein map karo. Sasta aur fast!`;
      interviewExplanation = `"I will represent characters using a fixed frequency array of size 26. A sliding window pointer will expand and contract dynamically, matching target string characters with constant time map checks."`;
      edgeCases = ["Empty string input", "Varying capital/lowercase characters", "String with numbers/spaces included", "Length of substring greater than parent string"];
      time = "O(N)";
      space = "O(1) auxiliary";
      break;

    case "trees_bst":
      recognition = `Traversals (Inorder, Preorder, Level order), root path sum, ancestors, heights, balanced checks, BST node operations.`;
      brainFlow = `Recursive node explorations or Iterative Queue (BFS) level-by-level expansions → Compare node values inside BST boundary constraints.`;
      coreLogic = `BST property: left child node values < parent node value < right child node values. Simple inorder traversal of BST always produces sorted elements.`;
      memoryTrick = `💡 Tree/BST Trick: "Recursion means postman delivery." Sabse neeche leaf node tak jao aur wahan se results parent node pe carry forward upar return karo.`;
      interviewExplanation = `"For level order traversals, I will use a Queue to capture nodes level-by-level. For BST validation, I will pass a dynamic boundary interval (min, max) recursively to verify all leaf subtrees."`;
      edgeCases = ["Null tree (root is null)", "Tree with only 1 root node", "Unbalanced skewed degenerate tree (looks like linked list)", "Negative tree node values"];
      time = "O(N)";
      space = "O(H) recursion depth";
      break;

    case "graphs":
      recognition = `Shortest paths, vertex connectivity, node networks, cycle checks, islands grouping, topological ordering.`;
      brainFlow = `Adjacency list populate karo → DFS/BFS run karke visited tracking list block karo → Dijkstra distance storage arrays minimize loops.`;
      coreLogic = `Vertices connected via weighted or unweighted edges. Queue tracks level levels (BFS) for unweighted shortest paths. Min-Heap tracks shortest path (Dijkstra) in weighted graphs.`;
      memoryTrick = `💡 Graph Trick: "Visited array is absolute boundary guard." Mark a node as visited jaise hi queue mein push karo, taaki infinite cycle loops mein na phasein!`;
      interviewExplanation = `"I will represent the graph with an adjacency list. BFS is used with a queue for level-by-level shortest path, and a Visited array tracks completed nodes to prevent cycle re-evaluations."`;
      edgeCases = ["Disconnected graph vertices", "Cycles present in undirected graph", "Graph has negative weight cycles", "Self-loop nodes"];
      time = "O(V + E)";
      space = "O(V)";
      break;

    case "dynamic_programming":
      recognition = `Overlapping subproblems, choice-based optimizations, maximum profits, minimum cost steps, grid exploration paths.`;
      brainFlow = `Recursive solution with memoization map (Top-Down) → Tabulation array optimization (Bottom-Up) → Space optimization to previous 2 rows or variables.`;
      coreLogic = `Instead of computing identical branches repeatedly, we store computed branch results in a lookup table. Future recursive hits lookup in O(1) time.`;
      memoryTrick = `💡 DP Trick: "Log what you solved." Ek diary maintain karo. Agli baar wahi query aaye toh diary check karo, calculation re-run mat karo!`;
      interviewExplanation = `"I will start with a recursive state equation. I'll memoize subproblem outputs in an array, and eventually convert it into an iterative bottom-up table to optimize stack space."`;
      edgeCases = ["Array size 0 or negative index bounds", "Integer boundary overflow during accumulations", "Impossible transition state cases"];
      time = "O(N)";
      space = "O(N)";
      break;

    case "trie":
      recognition = `Prefix matching, dictionary search, dynamic autocomplete lookup, bitwise XOR prefix computations.`;
      brainFlow = `Node contains character array of size 26 and isEnd boolean flat marker → insert nodes iteratively character by character → traverse for prefix validation.`;
      coreLogic = `Tree-like data structure where path from root to leaf represents a word string. Characters are mapped directly as node array references.`;
      memoryTrick = `💡 Trie Trick: "Prefix roadmap." Sab characters branches share karte hain. 'Cat' aur 'Car' me 'C-A' node shared hai, bache paths separated brackets banate hain.`;
      interviewExplanation = `"I will implement a Trie Node containing a 26-child array and an isWord flag. Inserting and searching strings will take O(L) time, where L is the length of the word, which is independent of the dictionary size."`;
      edgeCases = ["Null word insertion", "Search word length greater than matching node path", "Deleting non-existent trie entries", "Prefix matching empty values"];
      time = "O(L)";
      space = "O(WordCount * L * 26)";
      break;

    default:
      recognition = `Standard algorithms, binary power evaluation, prime calculations, modulo math formulas.`;
      brainFlow = `Mathematical divide and conquer or frequency counting of indices.`;
      coreLogic = `Divide input exponent by 2 repeatedly or check prime feasibility factors up to sqrt(N).`;
      memoryTrick = `💡 Algorithmic Trick: "Aadha aadha split maths." x^n is (x^(n/2))^2 for even exponents. Reduce complexity drastically!`;
      interviewExplanation = `"Using standard mathematical reductions like Sieve or binary exponentiation, we drop execution overheads from linear to logarithmic limits."`;
      edgeCases = ["Power is negative or zero", "Modulo overflows", "Extreme high inputs"];
      time = "O(log N)";
      space = "O(1)";
  }

  return {
    recognition,
    brainFlow,
    coreLogic,
    memoryTrick,
    interviewExplanation,
    edgeCases,
    similarPatterns: [],
    complexity: { time, space },
  };
}

export const QUESTIONS: Question[] = [
  // ----------------------------------------------------
  // ARRAYS & MATRIX (12 Questions)
  // ----------------------------------------------------
  {
    id: "Q1",
    leetcodeNumber: 1,
    title: "Two Sum",
    subtitle: "HashMap Complement Mapping",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: {
      recognition: "Question padhte hi samjho: Jab bhi array mein **Pairs** find karne bole jinka sum a target value ho, toh nested loops ki jagah complementary search with HashMap use karo.",
      brainFlow: "1. Brute Force socho: do nested loops `i` and `j` runs karo. Target milne par return `[i, j]`. Complexity: O(N²)\n2. Optimise: complement `target - arr[i]` check karo.\n3. HashMap maintain karo: store value and index. Agar complement map me hai, toh target instant mil gaya! O(1) checkout.",
      coreLogic: "Iterate through elements. Complement index standard mapping formula:\n`let complement = target - nums[i];` \nIn map: return indices. Out of map: store `{nums[i]: i}`. Single pass linear solution.",
      memoryTrick: "🧠 Two Sum Trick: " + '"Dost ki talaash." Har element chalte-chalte apne matching partner (target - current) ko dhundta hai HashMap register mein. Agar partner mila toh matching done, nahi toh khud register me enter ho jao!',
      interviewExplanation: "I'll use a single-pass hash map approach. While traversing, I check if the complement (target - current) exists in my map. If yes, I return their indices; otherwise, I store the current number with its index. This optimizes space-time from O(N²) to O(N).",
      edgeCases: [
        "Array elements negative ho sakte hain.",
        "Exactly same number multiple times use nahi hona chahiye (i !== j).",
        "Multiple pairs are possible but we only return the first valid indices pair."
      ],
      similarPatterns: [
        { questionId: "Q18", description: "4Sum also scales complementary check with multiple pointers" },
        { questionId: "Q30", description: "3Sum converges converging pointers for outer loops pairs matching" }
      ],
      complexity: { time: "O(N)", space: "O(N)" }
    }
  },
  {
    id: "Q2",
    leetcodeNumber: 75,
    title: "Sort Colors",
    subtitle: "Dutch National Flag Algorithm",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: generateTopicContent("arrays_matrix", "Q2", "Sort Colors", "Dutch National Flag")
  },
  {
    id: "Q3",
    leetcodeNumber: 169,
    title: "Majority Element",
    subtitle: "Boyer-Moore Voting Algorithm",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: generateTopicContent("arrays_matrix", "Q3", "Majority Element", "Boyer-Moore Voting")
  },
  {
    id: "Q4",
    leetcodeNumber: 53,
    title: "Maximum Subarray",
    subtitle: "Kadane's Algorithm",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: {
      recognition: "Question says: Find maximum contiguous sum subarray. Dimag mein click hona chahiye - **Kadane's Algorithm**. Agar dynamic prefixing ho, tabhi contiguous selection maximum sum nikalegi.",
      brainFlow: "1. Brute Force: compute sum of every possible subarray using nested loops O(N²).\n2. Kadane's optimization: carry local sum `sum`. Har step pe `sum += arr[i]`. \n3. Agar local `sum > max_sum` ho, toh update `max_sum`.\n4. Agar local `sum < 0` ho jaye, toh use 0 kar do (negative values piche ka load badhayenge, positive start behtar hai).",
      coreLogic: "Traverse array, accumulate current index value inside running variables.\n`sum = Math.max(nums[i], sum + nums[i]);` \n`maxSum = Math.max(maxSum, sum);` \nNo nested iteration needed.",
      memoryTrick: "🧠 Kadane's Trick: " + '"Lootera and Backpacker." Lootera raaste mein positive loot bag mein rakhta hai, par jaise hi net loss (sum < 0) ho jata hai, woh bag phek deta hai aur zero se fresh robbery start karta hai!',
      interviewExplanation: "To solve this in O(N), I use Kadane's Algorithm. I iterate once and maintain a running sum. At each element, if my running sum falls below zero, I reset it to zero because a negative prefix will only decrease any future sum. I track the maximum value of this running sum throughout.",
      edgeCases: [
        "All negative numbers in the array. In this case, sum shouldn't reset to 0; return the largest negative single element.",
        "Single element array returns the element itself."
      ],
      similarPatterns: [
        { questionId: "Q104", description: "Max Product Subarray uses two variables for negative values multiplication flipping" }
      ],
      complexity: { time: "O(N)", space: "O(1)" }
    }
  },
  {
    id: "Q5",
    leetcodeNumber: 121,
    title: "Best Time to Buy and Sell Stock",
    subtitle: "Two Pointers / Prefix Min",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: generateTopicContent("arrays_matrix", "Q5", "Stock Buy Sell", "Prefix Min")
  },
  {
    id: "Q6",
    leetcodeNumber: 31,
    title: "Next Permutation",
    subtitle: "Lexicographical Rearrangement",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: generateTopicContent("arrays_matrix", "Q6", "Next Permutation", "Lexicographical Swap")
  },
  {
    id: "Q7",
    leetcodeNumber: 48,
    title: "Rotate Image",
    subtitle: "Matrix Transpose & Reverse",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: generateTopicContent("arrays_matrix", "Q7", "Rotate Image", "Transpose & Reverse")
  },
  {
    id: "Q8",
    leetcodeNumber: 118,
    title: "Pascal's Triangle",
    subtitle: "Row Combinations Generation",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: generateTopicContent("arrays_matrix", "Q8", "Pascal Triangle", "Row Addition")
  },
  {
    id: "Q9",
    leetcodeNumber: 73,
    title: "Set Matrix Zeroes",
    subtitle: "Row/Col Flagging Technique",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: generateTopicContent("arrays_matrix", "Q9", "Set Matrix Zeroes", "First Row/Col Flags")
  },
  {
    id: "Q10",
    leetcodeNumber: 56,
    title: "Merge Overlapping Intervals",
    subtitle: "Sort & Extend Boundaries",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: generateTopicContent("arrays_matrix", "Q10", "Merge Intervals", "Sort & Merge")
  },
  {
    id: "Q11",
    leetcodeNumber: 88,
    title: "Merge Sorted Array",
    subtitle: "Three Pointers Backwards",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: generateTopicContent("arrays_matrix", "Q11", "Merge Sorted Array", "Backwards Pointers")
  },
  {
    id: "Q12",
    leetcodeNumber: 287,
    title: "Find the Duplicate Number",
    subtitle: "Floyd's Tortoise & Hare",
    topic: "Arrays & Matrix",
    topicId: "arrays_matrix",
    sections: generateTopicContent("arrays_matrix", "Q12", "Duplicate Number", "Cycle Detection")
  },

  // ----------------------------------------------------
  // ARRAYS ADVANCED (7 Questions)
  // ----------------------------------------------------
  {
    id: "Q13",
    leetcodeNumber: 128,
    title: "Longest Consecutive Sequence",
    subtitle: "HashSet Boundary Check",
    topic: "Arrays Advanced",
    topicId: "arrays_advanced",
    sections: generateTopicContent("arrays_advanced", "Q13", "Longest Consecutive Sequence", "HashSet Lookup")
  },
  {
    id: "Q14",
    leetcodeNumber: 324,
    title: "Subarray with given XOR",
    subtitle: "XOR Prefix Map Counting",
    topic: "Arrays Advanced",
    topicId: "arrays_advanced",
    sections: generateTopicContent("arrays_advanced", "Q14", "XOR Subarray", "Prefix Count")
  },
  {
    id: "Q15",
    leetcodeNumber: 560, // mapped from standard sum
    title: "Longest Subarray with 0 Sum",
    subtitle: "Prefix Sum HashMap Indices",
    topic: "Arrays Advanced",
    topicId: "arrays_advanced",
    sections: generateTopicContent("arrays_advanced", "Q15", "0-Sum Subarray", "Prefix Sum Index Map")
  },
  {
    id: "Q16",
    leetcodeNumber: 493,
    title: "Reverse Pairs",
    subtitle: "Modified Merge Sort Count",
    topic: "Arrays Advanced",
    topicId: "arrays_advanced",
    sections: generateTopicContent("arrays_advanced", "Q16", "Reverse Pairs", "Merge Sort Divide")
  },
  {
    id: "Q17",
    leetcodeNumber: 400, // inversion placeholder
    title: "Count Inversions",
    subtitle: "Divide & Conquer Index Counting",
    topic: "Arrays Advanced",
    topicId: "arrays_advanced",
    sections: generateTopicContent("arrays_advanced", "Q17", "Inversion Count", "Merge Sort Count")
  },
  {
    id: "Q18",
    leetcodeNumber: 18,
    title: "4Sum",
    subtitle: "Sort + Converging Loops",
    topic: "Arrays Advanced",
    topicId: "arrays_advanced",
    sections: generateTopicContent("arrays_advanced", "Q18", "4Sum", "Double Pointer Converge")
  },
  {
    id: "Q19",
    leetcodeNumber: 62,
    title: "Grid Unique Paths",
    subtitle: "Combinatorics Formula",
    topic: "Arrays Advanced",
    topicId: "arrays_advanced",
    sections: generateTopicContent("arrays_advanced", "Q19", "Unique Paths", "DP Grid Counting")
  },

  // ----------------------------------------------------
  // LINKED LISTS (10 Questions)
  // ----------------------------------------------------
  {
    id: "Q20",
    leetcodeNumber: 206,
    title: "Reverse a Linked List",
    subtitle: "Iterative Triple Pointer Swap",
    topic: "Linked Lists",
    topicId: "linked_lists",
    sections: {
      recognition: "Linked list nodes ka direction flip karna ho, ya references forward se backwards badalna ho. Think **Three Pointer Sliding**.",
      brainFlow: "1. Brute Force: stack me data save karke new nodes banao O(N) space.\n2. Optimise: space O(1) me elements swap karo pointer manipulation se.\n3. Teen pointer track par rakho: `prev` (starts null), `curr` (starts head), aur `next` (curr next reference temporal storage).\n4. Traversal ke waqt curr pointer's next ko piche trigger (prev) kar do, aur fir teeno pointers ko aage khiskaya.",
      coreLogic: "Initialize: `prev = null; curr = head; next = null;` \nLoop: \n`next = curr.next;` \n`curr.next = prev;` \n`prev = curr;` \n`curr = next;` \nReturn `prev` as new head.",
      memoryTrick: "🧠 Reverse List Trick: " + '"Aage ka rasta piche mod do." Har node apna aage ka hook (next) piche wale dost (prev) pe fasata hai. Par forward connection kho na jaye, isliye aage temporary check (next) hamesha lagakar aage chalo!',
      interviewExplanation: "To reverse a linked list in-place, I use three pointers: prev, curr, and next. In each step, I preserve the remaining list in 'next', point the current node back to 'prev', and then advance 'prev' and 'curr' one step forward. This runs in O(N) time and O(1) space.",
      edgeCases: [
        "Head is null (empty list).",
        "List has only 1 node (return as is).",
        "Circular list reference requires careful termination."
      ],
      similarPatterns: [
        { questionId: "Q29", description: "Flattening of a Linked List also uses iterative link mergers" }
      ],
      complexity: { time: "O(N)", space: "O(1)" }
    }
  },
  {
    id: "Q21",
    leetcodeNumber: 876,
    title: "Middle of the Linked List",
    subtitle: "Slow & Fast Pointer (Tortoise)",
    topic: "Linked Lists",
    topicId: "linked_lists",
    sections: generateTopicContent("linked_lists", "Q21", "Middle of List", "Tortoise Runner")
  },
  {
    id: "Q22",
    leetcodeNumber: 21,
    title: "Merge Two Sorted Lists",
    subtitle: "In-Place Tail Linking",
    topic: "Linked Lists",
    topicId: "linked_lists",
    sections: generateTopicContent("linked_lists", "Q22", "Merge Two Lists", "Dummy Node Sort")
  },
  {
    id: "Q23",
    leetcodeNumber: 19,
    title: "Remove N-th Node From End",
    subtitle: "Two Pointers Delay Gap",
    topic: "Linked Lists",
    topicId: "linked_lists",
    sections: generateTopicContent("linked_lists", "Q23", "Remove Nth End", "Delay Pointers Gap")
  },
  {
    id: "Q24",
    leetcodeNumber: 2,
    title: "Add Two Numbers",
    subtitle: "Linked Sum & Carry Loop",
    topic: "Linked Lists",
    topicId: "linked_lists",
    sections: generateTopicContent("linked_lists", "Q24", "Add Two Numbers", "Digit Addition Loop")
  },
  {
    id: "Q25",
    leetcodeNumber: 237,
    title: "Delete Node in a Linked List",
    subtitle: "Value Copying & Overwriting",
    topic: "Linked Lists",
    topicId: "linked_lists",
    sections: generateTopicContent("linked_lists", "Q25", "Delete Given Node", "Value Overwrite")
  },
  {
    id: "Q26",
    leetcodeNumber: 160,
    title: "Intersection of Two Linked Lists",
    subtitle: "Pointers Length Compensation Loop",
    topic: "Linked Lists",
    topicId: "linked_lists",
    sections: generateTopicContent("linked_lists", "Q26", "Intersection Lists", "Length Offset Equalizer")
  },
  {
    id: "Q27",
    leetcodeNumber: 141,
    title: "Linked List Cycle",
    subtitle: "Tortoise & Hare Meet",
    topic: "Linked Lists",
    topicId: "linked_lists",
    sections: generateTopicContent("linked_lists", "Q27", "Linked List Cycle", "Cycle Detector Meet")
  },
  {
    id: "Q28",
    leetcodeNumber: 142,
    title: "Linked List Cycle II",
    subtitle: "Meetpoint Distance Compensation",
    topic: "Linked Lists",
    topicId: "linked_lists",
    sections: generateTopicContent("linked_lists", "Q28", "Cycle II Head Meet", "Offset Traversal Return")
  },
  {
    id: "Q29",
    leetcodeNumber: 143, // flat placeholder
    title: "Flattening of a Linked List",
    subtitle: "Vertical-Horizontal Merging",
    topic: "Linked Lists",
    topicId: "linked_lists",
    sections: generateTopicContent("linked_lists", "Q29", "Flatten List", "Recursion Merger")
  },

  // ----------------------------------------------------
  // TWO POINTERS & GREEDY (5 Questions)
  // ----------------------------------------------------
  {
    id: "Q30",
    leetcodeNumber: 15,
    title: "3Sum",
    subtitle: "Sort & Converging Two Pointers",
    topic: "Two Pointers & Greedy",
    topicId: "two_pointers",
    sections: {
      recognition: "Array triplets find karne hain jinka sum constant zero/target ho. Standard O(N³) brute nested arrays, direct **Sort and Converge pointers** logic trigger karega O(N²).",
      brainFlow: "1. Brute: O(N³) triple nested loop runs. Space auxiliary for set O(N) duplicate filtering.\n2. Optimize: Sort index elements O(N log N) to align boundaries.\n3. Outer element `nums[i]` fix karo. Agar duplicates pass ho, skip matching.\n4. Left pointers index `j = i + 1`, Right pointer `k = nums.length - 1` set karo and balance coordinates convergence standard sum logic check parameters.",
      coreLogic: "Traverse index. If `nums[i] + nums[j] + nums[k] === 0`, push to results array.\nReduce left/right margins avoiding identical duplicate indices values on bounds expansion loop.",
      memoryTrick: "🧠 3Sum Trick: " + '"Ek Anchor, Do Runners." Pehla element Anchor banta hai. Baki do runners left end aur right end se start karke target value ke range adjust karne aate hain. Sorted array hone se movement clear hai!',
      interviewExplanation: "By sorting the array, I can fix one element and use the Two Sum Two-Pointer technique for the rest of the array. To avoid duplicates, I skip identical elements for both the anchor and the runners, dropping the complexity to O(N²) without extra storage.",
      edgeCases: [
        "Array elements duplicate ho sakte hain, strict skips required.",
        "Size of array < 3 returns empty array."
      ],
      similarPatterns: [
        { questionId: "Q1", description: "Two Sum hash complement match logic on linear traverse" },
        { questionId: "Q18", description: "4Sum utilizes 2 Anchor nested layers with converging pointers" }
      ],
      complexity: { time: "O(N²)", space: "O(1) auxiliary" }
    }
  },
  {
    id: "Q31",
    leetcodeNumber: 42,
    title: "Trapping Rain Water",
    subtitle: "Two Pointers Max Boundaries Tracker",
    topic: "Two Pointers & Greedy",
    topicId: "two_pointers",
    sections: generateTopicContent("two_pointers", "Q31", "Trapping Rain Water", "Max Boundaries Track")
  },
  {
    id: "Q32",
    leetcodeNumber: 435, // meeting placeholder
    title: "N Meetings in One Room",
    subtitle: "Greedy Sort Finish Time",
    topic: "Two Pointers & Greedy",
    topicId: "two_pointers",
    sections: generateTopicContent("two_pointers", "Q32", "N Meetings", "Finish Boundary Sort")
  },
  {
    id: "Q33",
    leetcodeNumber: 436, // platform placeholder
    title: "Minimum Platforms",
    subtitle: "Sort Arrivals & Departures Separately",
    topic: "Two Pointers & Greedy",
    topicId: "two_pointers",
    sections: generateTopicContent("two_pointers", "Q33", "Minimum Platforms", "Time Intersect Points")
  },
  {
    id: "Q34",
    leetcodeNumber: 437, // jobs placeholder
    title: "Job Sequencing Problem",
    subtitle: "Greedy Greedy Deadline Fill Slots",
    topic: "Two Pointers & Greedy",
    topicId: "two_pointers",
    sections: generateTopicContent("two_pointers", "Q34", "Job Sequencing", "Max Deadline Array Slots")
  },

  // ----------------------------------------------------
  // RECURSION & BACKTRACKING (7 Questions)
  // ----------------------------------------------------
  {
    id: "Q35",
    leetcodeNumber: 399, // subset sum placeholder
    title: "Subset Sums",
    subtitle: "Sum Accumulations Branches",
    topic: "Recursion & Backtracking",
    topicId: "recursion_backtracking",
    sections: generateTopicContent("recursion_backtracking", "Q35", "Subset Sums", "Recursive Path Sum")
  },
  {
    id: "Q36",
    leetcodeNumber: 90,
    title: "Subsets II",
    subtitle: "Recursive Choice Skipping Duplicates",
    topic: "Recursion & Backtracking",
    topicId: "recursion_backtracking",
    sections: generateTopicContent("recursion_backtracking", "Q36", "Subsets II", "Recursion Duplicate Avoid")
  },
  {
    id: "Q37",
    leetcodeNumber: 39,
    title: "Combination Sum",
    subtitle: "Unbounded Element Inclusion Tree",
    topic: "Recursion & Backtracking",
    topicId: "recursion_backtracking",
    sections: generateTopicContent("recursion_backtracking", "Q37", "Combination Sum", "Re-entrant Recursion")
  },
  {
    id: "Q38",
    leetcodeNumber: 40,
    title: "Combination Sum II",
    subtitle: "Bounded Element Traversal skips duplicates",
    topic: "Recursion & Backtracking",
    topicId: "recursion_backtracking",
    sections: generateTopicContent("recursion_backtracking", "Q38", "Combination Sum II", "Sort and Forward Skip Loop")
  },
  {
    id: "Q39",
    leetcodeNumber: 131,
    title: "Palindrome Partitioning",
    subtitle: "Recursive Backtracking Split Verification",
    topic: "Recursion & Backtracking",
    topicId: "recursion_backtracking",
    sections: generateTopicContent("recursion_backtracking", "Q39", "Palindrome Partition", "Dynamic String Split")
  },
  {
    id: "Q40",
    leetcodeNumber: 51,
    title: "N-Queens",
    subtitle: "Row Col Diagonal Conflict Backtracking",
    topic: "Recursion & Backtracking",
    topicId: "recursion_backtracking",
    sections: {
      recognition: "Puzzles jo board constraints explore karein, coordinates matrix validate karein, and complete combinations find karein. **Backtracking conflict check** pattern.",
      brainFlow: "1. Board set up row by row position checking.\n2. Recursion function: try placing a Queen at columns of current row `row`.\n3. Validate conflict: same column, left diagonal, or right diagonal check.\n4. If conflict-free: place Queen, make recursive call for `row + 1`.\n5. Backtrack: remove Queen (reset block) to check remaining columns.",
      coreLogic: "Recursive place loop:\n`if (isValid(board, row, col)) {` \n  `board[row][col] = 'Q';` \n  `solve(row + 1);` \n  `board[row][col] = '.';` \n`}`\nCan optimize coordinate collisions with lookup arrays / boolean hashes.",
      memoryTrick: "🧠 N-Queens Trick: " + '"Laxman Rekha bounds check." Queen place karne se pehle upar vertical column, upar-left diagonal, aur upar-right diagonal boundaries pe checks lagate hain. Agar koi collision nahi hai, place and forward recursion. Dead-end mila toh pick back choice!',
      interviewExplanation: "I will use recursion with backtracking. For each row, I iterate through every column. Before placing a Queen, I verify that there are no horizontal, vertical, or diagonal conflicts. Once placed, we transition to the next row. If that branch fails, we undo the placement and check the next slot.",
      edgeCases: [
        "N = 1 returns simple board.",
        "N = 2, 3 have zero valid configurations solutions.",
        "N = 4 is standard solution output board."
      ],
      similarPatterns: [
        { questionId: "Q41", description: "Sudoku Solver uses identical board bounds conflict loops backtracking" }
      ],
      complexity: { time: "O(N!)", space: "O(N²) board representation" }
    }
  },
  {
    id: "Q41",
    leetcodeNumber: 37,
    title: "Sudoku Solver",
    subtitle: "Matrix Block Bounds Checker Recursion",
    topic: "Recursion & Backtracking",
    topicId: "recursion_backtracking",
    sections: generateTopicContent("recursion_backtracking", "Q41", "Sudoku Solver", "Row-Col-Box Validate")
  },

  // ----------------------------------------------------
  // BINARY SEARCH (3 Questions)
  // ----------------------------------------------------
  {
    id: "Q42",
    leetcodeNumber: 33,
    title: "Search in Rotated Sorted Array",
    subtitle: "Divide and Conquer pivot logic",
    topic: "Binary Search",
    topicId: "binary_search",
    sections: {
      recognition: "Search operation, Sorted array standard (with rotated offsets), performance O(log N) target. Direct **Binary Search with Side feasibility check**.",
      brainFlow: "1. Normal Binary Search: split array mid and check `nums[mid] === target`.\n2. In rotated array: one half of standard partition is *always* strictly sorted.\n3. Check sorted half: Is `nums[low] <= nums[mid]`? If yes, left half is sorted.\n4. If target lies in this sorted range bounds: update boundaries `high = mid - 1`. If not: search right half.\n5. If right is sorted: do same boundary bounds containment check for right side.",
      coreLogic: "Calculate midpoint `mid = Math.floor((low + high) / 2)`.\nCheck order conditions:\n`if (nums[low] <= nums[mid]) {` // Left sorted\n  `if (target >= nums[low] && target < nums[mid]) high = mid - 1; else low = mid + 1;`\n`} else {` // Right sorted\n  `if (target > nums[mid] && target <= nums[high]) low = mid + 1; else high = mid - 1;`\n`}`",
      memoryTrick: "🧠 Rotated Search Trick: " + '"Ek side toh safe path hai." Bhale hi array beech mein se toota (rotated) ho, check mid element ke baad humesha ek side bilkul sahi order (sorted) mein dikhega. Pehle check karo kaunsa side simple (sorted) hai, uske according targets explore karo!',
      interviewExplanation: "Even when rotated, if we split the array in half, at least one half will always be sorted. I will check which half is sorted. If the target lies within the boundaries of that sorted half, I search inside it. Otherwise, I search the other half. This keeps search cost at O(log N).",
      edgeCases: [
        "Array is not rotated at all (behaves like normal BS).",
        "Target is not found (returns -1).",
        "Array has duplicate boundaries elements (requires normal sequential search adjustments)."
      ],
      similarPatterns: [],
      complexity: { time: "O(log N)", space: "O(1)" }
    }
  },
  {
    id: "Q43",
    leetcodeNumber: 4,
    title: "Median of Two Sorted Arrays",
    subtitle: "Double Array Partition Balance Search",
    topic: "Binary Search",
    topicId: "binary_search",
    sections: generateTopicContent("binary_search", "Q43", "Median of Two Sorted Arrays", "Left-Right Partition Boundary")
  },
  {
    id: "Q44",
    leetcodeNumber: 404, // kth sorted placeholder
    title: "K-th Element of Two Sorted Arrays",
    subtitle: "Partition Counter Binary Search",
    topic: "Binary Search",
    topicId: "binary_search",
    sections: generateTopicContent("binary_search", "Q44", "Kth Element Sorted", "Dual Binary Search Bounds")
  },

  // ----------------------------------------------------
  // HEAPS & STACKS (10 Questions)
  // ----------------------------------------------------
  {
    id: "Q45",
    leetcodeNumber: 225,
    title: "Implement Stack using Queues",
    subtitle: "Rotate Queue Elements LIFO",
    topic: "Heaps & Stacks",
    topicId: "heaps_stacks",
    sections: generateTopicContent("heaps_stacks", "Q45", "Stack using Queue", "Queue Elements Rotate LIFO")
  },
  {
    id: "Q46",
    leetcodeNumber: 232,
    title: "Implement Queue using Stacks",
    subtitle: "Double Stack Push/Pop Inversion",
    topic: "Heaps & Stacks",
    topicId: "heaps_stacks",
    sections: generateTopicContent("heaps_stacks", "Q46", "Queue using Stacks", "Push-Pop Inversion Stacks")
  },
  {
    id: "Q47",
    leetcodeNumber: 496,
    title: "Next Greater Element",
    subtitle: "Monotonic Decreasing Stack Lookup",
    topic: "Heaps & Stacks",
    topicId: "heaps_stacks",
    sections: generateTopicContent("heaps_stacks", "Q47", "Next Greater Element", "Monotonic Decreasing Stack")
  },
  {
    id: "Q48",
    leetcodeNumber: 84,
    title: "Largest Rectangle in Histogram",
    subtitle: "Monotonic Stack Left-Right Limits",
    topic: "Heaps & Stacks",
    topicId: "heaps_stacks",
    sections: generateTopicContent("heaps_stacks", "Q48", "Largest Rectangle Histogram", "Boundary Width Limits Stack")
  },
  {
    id: "Q49",
    leetcodeNumber: 239,
    title: "Sliding Window Maximum",
    subtitle: "Monotonic Decreasing Deque indices",
    topic: "Heaps & Stacks",
    topicId: "heaps_stacks",
    sections: generateTopicContent("heaps_stacks", "Q49", "Sliding Window Max", "Double Ended Queue Monotonic")
  },
  {
    id: "Q50",
    leetcodeNumber: 155,
    title: "Min Stack",
    subtitle: "Synchronous Min Track / Formula Stack",
    topic: "Heaps & Stacks",
    topicId: "heaps_stacks",
    sections: generateTopicContent("heaps_stacks", "Q50", "Min Stack", "Twin Min Tracker Stack")
  },
  {
    id: "Q51",
    leetcodeNumber: 994,
    title: "Rotting Oranges",
    subtitle: "BFS Queue Level Spread Matrix",
    topic: "Heaps & Stacks",
    topicId: "heaps_stacks",
    sections: generateTopicContent("heaps_stacks", "Q51", "Rotting Oranges", "Matrix Queue BFS Levels")
  },
  {
    id: "Q52",
    leetcodeNumber: 460,
    title: "LFU Cache",
    subtitle: "Frequency Node Doubly Linked Lists",
    topic: "Heaps & Stacks",
    topicId: "heaps_stacks",
    sections: generateTopicContent("heaps_stacks", "Q52", "LFU Cache", "Frequency Lists Linked Node Map")
  },
  {
    id: "Q53",
    leetcodeNumber: 146,
    title: "LRU Cache",
    subtitle: "HashMap with Doubly Linked List nodes",
    topic: "Heaps & Stacks",
    topicId: "heaps_stacks",
    sections: {
      recognition: "Question is asking for design: get() and put() operations in O(1) constant time with cache eviction of Least Recently Used key values. **Hash map with Doubly Linked List**.",
      brainFlow: "1. Direct array or standard JS objects take O(N) lookup/shift for update evictions.\n2. To achieve O(1) for both: we need Hash Map (for direct lookup value pointer) and Doubly Linked List DLL (for direct O(1) node addition/removal).\n3. Most recently used node is always shifted to the HEAD.\n4. Cache full? Delete key matching node at the TAIL (least recently accessed).",
      coreLogic: "Create custom `Node { key, val, prev, next }` class structures.\nMap holds `{ key: Node }` references.\n`put(key, val)`: if exists, delete and re-insert node near head with new value. If not in map, clean tail if capacity exceeded and link node next to head pointers.",
      memoryTrick: "🧠 LRU Cache Trick: " + '"Dynamic VIP line." Cache elements ko ek doubly linked list line mein khada rakho. Jo bhi item touch (get/put) ho, use fatfat line ke sabse aage (head) khada kar do. Line ke sabse piche (tail) khada bechara cache capacity full hone par discard (evict) ho jayega!',
      interviewExplanation: "I will implement a custom Doubly Linked List combined with a HashMap. The Hash Map stores the keys mapped to list nodes for O(1) key access. The Doubly Linked List lets us move accessed nodes to the head and evict the tail node in O(1) time when capacity limits are crossed.",
      edgeCases: [
        "Capacity 1 test cases require clean head/tail checks.",
        "Overwriting existing key doesn't increase cache usage length, update DLL values."
      ],
      similarPatterns: [
        { questionId: "Q52", description: "LFU Cache adds frequency keys tracker lists sorting layers" }
      ],
      complexity: { time: "O(1) both get/put", space: "O(Capacity) size limits" }
    }
  },
  {
    id: "Q54",
    leetcodeNumber: 295,
    title: "Find Median from Data Stream",
    subtitle: "Dual Min-Max Heaps balance tracking",
    topic: "Heaps & Stacks",
    topicId: "heaps_stacks",
    sections: generateTopicContent("heaps_stacks", "Q54", "Median Data Stream", "Dual Heaps Min Max Balance")
  },

  // ----------------------------------------------------
  // STRINGS (11 Questions)
  // ----------------------------------------------------
  {
    id: "Q55",
    leetcodeNumber: 151,
    title: "Reverse Words in a String",
    subtitle: "Clean Whitespaces String Pointers Splitting",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q55", "Reverse Words", "Whitespace Scan Split")
  },
  {
    id: "Q56",
    leetcodeNumber: 14,
    title: "Longest Common Prefix",
    subtitle: "First-Last String Sort Character Compare",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q56", "Longest Common Prefix", "Sorted Ends Comparison")
  },
  {
    id: "Q57",
    leetcodeNumber: 13,
    title: "Roman to Integer",
    subtitle: "Backward Addition / Subtraction Offset Check",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q57", "Roman to Integer", "Backward Offset Deductions")
  },
  {
    id: "Q58",
    leetcodeNumber: 12,
    title: "Integer to Roman",
    subtitle: "Fixed Arrays Value Div/Mod Reductions",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q58", "Integer to Roman", "Fixed Dictionary Reductions")
  },
  {
    id: "Q59",
    leetcodeNumber: 28,
    title: "Implement strStr()",
    subtitle: "KMP String Matching Algorithm",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q59", "strStr KMP", "LPS Boundary Array Matching")
  },
  {
    id: "Q60",
    leetcodeNumber: 8,
    title: "String to Integer (atoi)",
    subtitle: "Numeric Scan Boundary Overflow Bounds",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q60", "atoi String Conversion", "Integer Overflow Safeguard Scan")
  },
  {
    id: "Q61",
    leetcodeNumber: 5,
    title: "Longest Palindromic Substring",
    subtitle: "Expand Around Center pointers",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q61", "Longest Palindrome Substring", "Expand Center Odd Even Pointers")
  },
  {
    id: "Q62",
    leetcodeNumber: 242,
    title: "Valid Anagram",
    subtitle: "Fixed Letter Frequency Mapping Array",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q62", "Valid Anagram", "Character Frequencies Balanced Array")
  },
  {
    id: "Q63",
    leetcodeNumber: 49,
    title: "Group Anagrams",
    subtitle: "Sorted Character Key Mapping Lists",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q63", "Group Anagrams", "Alphabetical Key Hash Groups")
  },
  {
    id: "Q64",
    leetcodeNumber: 165,
    title: "Compare Version Numbers",
    subtitle: "Dot Token Parsing Conversion Pointers",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q64", "Compare Version", "Token Conversion Value Loops")
  },
  {
    id: "Q65",
    leetcodeNumber: 20,
    title: "Valid Parentheses",
    subtitle: "LIFO Character Push Map Match",
    topic: "Strings",
    topicId: "strings",
    sections: generateTopicContent("strings", "Q65", "Valid Parentheses", "LIFO Brackets Stack Balance")
  },

  // ----------------------------------------------------
  // TREES & BST (30 Questions)
  // ----------------------------------------------------
  ...Array.from({ length: 30 }).map((_, i) => {
    const num = 66 + i;
    let title = `Tree Question ${num}`;
    let subtitle = "DFS Traverse Pattern";
    if (num === 66) { title = "Inorder Traversal"; subtitle = "Left-Root-Right Depth First"; }
    if (num === 72) { title = "Level Order Traversal"; subtitle = "Breadth-First Level Expand Queue"; }
    if (num === 76) { title = "Lowest Common Ancestor"; subtitle = "Recursive Split Target Nodes Search"; }
    if (num === 91) { title = "Validate Binary Search Tree"; subtitle = "Recursive Boundary Value Range Constraints"; }

    return {
      id: `Q${num}`,
      leetcodeNumber: 94 + (i * 2), // generate dummy sorted numbers
      title,
      subtitle,
      topic: "Trees & BST",
      topicId: "trees_bst",
      sections: generateTopicContent("trees_bst", `Q${num}`, title, subtitle)
    };
  }),

  // ----------------------------------------------------
  // GRAPHS (8 Questions)
  // ----------------------------------------------------
  ...Array.from({ length: 8 }).map((_, i) => {
    const num = 96 + i;
    let title = `Graph Pattern ${num}`;
    let subtitle = "Adjacency Matrix Exploration DFS";
    if (num === 96) { title = "BFS of Graph"; subtitle = "Breadth-First queue layer visited"; }
    if (num === 97) { title = "DFS of Graph"; subtitle = "Depth-First recursive visited tracking"; }
    if (num === 101) { title = "Number of Islands"; subtitle = "BFS Matrix Flood Fill Connectivity Groups"; }
    if (num === 102) { title = "Dijkstra's Algorithm"; subtitle = "Min-Heap Distance Relaxation Weight Graph"; }

    return {
      id: `Q${num}`,
      leetcodeNumber: 200 + (i * 10),
      title,
      subtitle,
      topic: "Graphs",
      topicId: "graphs",
      sections: generateTopicContent("graphs", `Q${num}`, title, subtitle)
    };
  }),

  // ----------------------------------------------------
  // DYNAMIC PROGRAMMING (10 Questions)
  // ----------------------------------------------------
  {
    id: "Q104",
    leetcodeNumber: 152,
    title: "Maximum Product Subarray",
    subtitle: "Dynamic Dual State min-max tracker",
    topic: "Dynamic Programming",
    topicId: "dynamic_programming",
    sections: {
      recognition: "Subarray contiguous aggregation question. par sign flip multiplication variables double track are necessary. **Dynamic dual boundary tracker (Min & Max)**.",
      brainFlow: "1. Brute Force: nested loops check subarray product O(N²).\n2. Normal Kadane's registers only positive sum bounds tracker.\n3. Product requires dynamic positive and negative minimum tracks.\n4. Negative * Negative = Positive. We keep two variables: `maxProduct` and `minProduct`.\n5. If current element is negative, swap `maxProduct` and `minProduct` values, then multiply.",
      coreLogic: "Traverse index. If `nums[i] < 0`, swap: `let temp = maxVal; maxVal = minVal; minVal = temp;` \nEvaluate products:\n`maxVal = Math.max(nums[i], maxVal * nums[i]);` \n`minVal = Math.min(nums[i], minVal * nums[i]);` \nTrack highest global `maxVal`.",
      memoryTrick: "🧠 Max Product Subarray: " + '"Dushmano ka dushman dost." Array mein jab do negative numbers aapas mein multiply hote hain toh direct bada positive number banate hain. Isiliye hum raste mein minimum product (highly negative tracker) ko hamesha save rakhte hain, kyuki dushman negative aate hi woh sabse bada ban jayega!',
      interviewExplanation: "Because product values can flip due to multiplying two negative numbers, standard single prefixing fails. I track both maximum product and minimum product at each index. On encountering a negative element, I swap their values before performing state updates, yielding an elegant O(N) solution.",
      edgeCases: [
        "Zero element in the array breaks chain; reset running values min/max to nums[i].",
        "Single element arrays returns the element value."
      ],
      similarPatterns: [
        { questionId: "Q4", description: "Maximum Subarray uses Kadane's to reset prefix sums at zero limit" }
      ],
      complexity: { time: "O(N)", space: "O(1)" }
    }
  },
  {
    id: "Q105",
    leetcodeNumber: 1143,
    title: "Longest Common Subsequence",
    subtitle: "Double Grid Matching Matrix DP",
    topic: "Dynamic Programming",
    topicId: "dynamic_programming",
    sections: {
      recognition: "Two strings given, subsequence alignment, maximize count bounds common subsets. Trigger standard **Grid DP with string offsets indexing**.",
      brainFlow: "1. Brute: explore all index subsets recursion O(2^(N+M)) combinations.\n2. Overlapping hits are standard (memoize coordinates checks).\n3. Iterative Table `dp[i][j]` tracks LCS till length indexes `i` and `j`.\n4. If `S1[i-1] === S2[j-1]`, we include element: `dp[i][j] = 1 + dp[i-1][j-1]`.\n5. If different: we find maximum possible skipping index: `dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1])`.",
      coreLogic: "Initialize `dp` matrix sized `(N+1) x (M+1)` with zero.\nDouble loop:\n`if (s1[i-1] === s2[j-1]) dp[i][j] = dp[i-1][j-1] + 1;` \n`else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);` \nResult at `dp[N][M]`.",
      memoryTrick: "🧠 Longest Common Subsequence: " + '"Match toh diagonal, Miss toh standard maximum." Agar letter match hota hai, toh diagonal safe count coordinate (+1) le lo. Agar matching letter fail hota hai, toh pichle left ya pichle upar block values me se maximum ko carry forward karo!',
      interviewExplanation: "I will set up a 2D matrix sized (N+1)x(M+1) representing the common subsequence lengths. If the characters match, we transition diagonally by adding 1. If they mismatch, we carry over the maximum possible length from either skipping the current character of the first string or the second string.",
      edgeCases: [
        "Strings share absolutely zero common letters (returns 0).",
        "One string is completely empty (returns 0)."
      ],
      similarPatterns: [
        { questionId: "Q108", description: "Edit Distance uses triple grid transition for insert/delete/replace state costs" }
      ],
      complexity: { time: "O(N * M)", space: "O(N * M) space reducible to O(M)" }
    }
  },
  ...Array.from({ length: 8 }).map((_, i) => {
    const num = 106 + i;
    let title = `DP Question ${num}`;
    let subtitle = "Matrix Table Transitions";
    if (num === 106) { title = "Longest Increasing Subsequence"; subtitle = "Dynamic Tabulation / Binary Search Bounds"; }
    if (num === 107) { title = "0-1 Knapsack Problem"; subtitle = "Items-Weights Dynamic Maximum Value"; }

    return {
      id: `Q${num}`,
      leetcodeNumber: 300 + (i * 12),
      title,
      subtitle,
      topic: "Dynamic Programming",
      topicId: "dynamic_programming",
      sections: generateTopicContent("dynamic_programming", `Q${num}`, title, subtitle)
    };
  }),

  // ----------------------------------------------------
  // TRIE (6 Questions)
  // ----------------------------------------------------
  {
    id: "Q114",
    leetcodeNumber: 208,
    title: "Implement Trie (Prefix Tree)",
    subtitle: "26-child Node array prefix search",
    topic: "Trie",
    topicId: "trie",
    sections: {
      recognition: "Dynamic dictionary word search, fast prefix checks, complete key insertions. **Trie Node letter branching standard**.",
      brainFlow: "1. Array list search takes linear time per check O(W * dictionary_size).\n2. Trie node contains children list size 26 array pointers, and `isEnd` flat status flag.\n3. Insert: traverse letters. If matching index null, create new Trie Node block, advance.\n4. Search: traverse letters. If null, return false. End of word checks `isEnd` value flat.\n5. startsWith: traverse letters, if complete node references exist, return true.",
      coreLogic: "Create node structure: \n`class TrieNode { children = new Array(26).fill(null); isEnd = false; }` \nMap letters using `char.charCodeAt(0) - 97` index values.",
      memoryTrick: "🧠 Trie Prefix: " + '"Roadmap branches." Word ke letters ko safe roads ki tarah map karo. Root se start hoke har node ek key character milestone hai jahan se 26 nayi roads phat sakti hain. ' + "'C-A-T' and 'C-A-R' roads are shared, saving storage!",
      interviewExplanation: "I will implement a multi-way search tree. Each node contains a fixed array of size 26 and a boolean flag isEnd. Inserting and searching take O(L) where L is the string length, which is exceptionally fast and scales independently of the dictionary size.",
      edgeCases: [
        "Checking words with non-lowercase parameters (adjust offsets).",
        "Empty string operations returns true for startsWith empty."
      ],
      similarPatterns: [],
      complexity: { time: "O(L) for operations", space: "O(WordCount * L * 26) allocation" }
    }
  },
  ...Array.from({ length: 5 }).map((_, i) => {
    const num = 115 + i;
    let title = `Trie Design ${num}`;
    let subtitle = "Letter Prefix Branches Node";
    if (num === 115) { title = "Implement Trie II"; subtitle = "Duplicate Words Prefix Counting Map"; }
    if (num === 118) { title = "Max XOR of Two Numbers in Array"; subtitle = "Binary Trie bitwise prefix paths search"; }

    return {
      id: `Q${num}`,
      leetcodeNumber: 210 + (i * 15),
      title,
      subtitle,
      topic: "Trie",
      topicId: "trie",
      sections: generateTopicContent("trie", `Q${num}`, title, subtitle)
    };
  }),

  // ----------------------------------------------------
  // ALGORITHMS (4 Questions)
  // ----------------------------------------------------
  ...Array.from({ length: 4 }).map((_, i) => {
    const num = 120 + i;
    let title = `Math Algorithm ${num}`;
    let subtitle = "Algorithmic Number Logic";
    if (num === 120) { title = "Sieve of Eratosthenes"; subtitle = "Prime check flagging array coordinates"; }
    if (num === 121) { title = "Greatest Common Divisor"; subtitle = "Euclidean GCD Remainders Loop"; }

    return {
      id: `Q${num}`,
      leetcodeNumber: 1000 + i,
      title,
      subtitle,
      topic: "Algorithms",
      topicId: "algorithms",
      sections: generateTopicContent("algorithms", `Q${num}`, title, subtitle)
    };
  })
];
