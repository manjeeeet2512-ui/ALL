#include <bits/stdc++.h>
using namespace std;

struct Production {
    string head;
    vector<string> body;
};

enum ActionType { ACT_SHIFT, ACT_REDUCE, ACT_ACCEPT, ACT_ERROR };

struct Action {
    ActionType type;
    int number;  // for shift: target state; for reduce: production index
    Action(ActionType t = ACT_ERROR, int n = -1) : type(t), number(n) {}
};

class Parser {
public:
    vector<Production> prods;
    string startSymbol;

    // ACTION and GOTO tables
    // actionTable[state][terminal] = Action
    map<int, map<string, Action>> actionTable;
    // gotoTable[state][nonterminal] = nextState
    map<int, map<string, int>> gotoTable;

    Parser(const vector<Production>& p, const string& start) :
        prods(p), startSymbol(start) {
        buildParser();
    }

    void parse(const vector<string>& tokens) {
        vector<int> stateStack;
        vector<string> symbolStack;
        stateStack.push_back(0);
        size_t ip = 0;

        vector<string> input = tokens;
        input.push_back("$");  // end marker

        while (true) {
            int s = stateStack.back();
            string a = input[ip];

            Action act = ACT_ERROR == ACT_ERROR ? Action() : Action();  // placeholder
            if (actionTable.count(s) && actionTable[s].count(a)) {
                act = actionTable[s][a];
            } else {
                act = Action(ACT_ERROR, -1);
            }

            if (act.type == ACT_SHIFT) {
                // shift
                symbolStack.push_back(a);
                stateStack.push_back(act.number);
                ip++;
            }
            else if (act.type == ACT_REDUCE) {
                int prodIdx = act.number;
                const Production& prod = prods[prodIdx];
                int len = prod.body.size();
                for (int i = 0; i < len; i++) {
                    symbolStack.pop_back();
                    stateStack.pop_back();
                }
                symbolStack.push_back(prod.head);
                int s2 = stateStack.back();
                int gotoState = -1;
                if (gotoTable.count(s2) && gotoTable[s2].count(prod.head)) {
                    gotoState = gotoTable[s2][prod.head];
                } else {
                    // error
                    cerr << "Goto entry missing for state " << s2 << " and head " << prod.head << "\n";
                    return;
                }
                stateStack.push_back(gotoState);
            }
            else if (act.type == ACT_ACCEPT) {
                cout << "Input accepted.\n";
                return;
            }
            else {
                cerr << "Parsing error at token " << a << ", state " << s << "\n";
                return;
            }
        }
    }

private:
    void buildParser() {
    }
};

// Example usage:
int main() {
    vector<Production> prods;
    prods.push_back({"S'", {"E"}});
    prods.push_back({"E", {"E", "+", "T"}});
    prods.push_back({"E", {"T"}});
    prods.push_back({"T", {"T", "*", "F"}});
    prods.push_back({"T", {"F"}});
    prods.push_back({"F", {"(", "E", ")"}});
    prods.push_back({"F", {"id"}});

    Parser parser(prods, "S'");

    // A token sequence (terminals)
    vector<string> tokens = {"id", "+", "id", "*", "id"};
    parser.parse(tokens);

    return 0;
}
