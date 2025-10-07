#include <iostream>
using namespace std;

const int KWOTA = 4;
const int N = 4; // liczba różnych nominałów
int NOMINALYT[N] = {1, 2, 5, 10}; // dostępne nominały monet

int IleMonet(int Reszta[]) {
    int i, j, k;
    int IleM[KWOTA+1];
    int ResztaM[KWOTA+1][N];

    // Inicjalizacja - dla kwoty 0 potrzeba 0 monet
    IleM[0] = 0;
    for (i = 0; i < N; i++) ResztaM[0][i] = 0;

    // Dla każdej kwoty od 1 do KWOTA inicjalizujemy na maksymalną wartość
    for (i = 1; i <= KWOTA; i++) IleM[i] = KWOTA + 1;

    // Główny algorytm programowania dynamicznego
    for (i = 1; i <= KWOTA; i++) {
        for (j = 0; j < N; j++) {
            if (NOMINALYT[j] <= i) {
                if (IleM[i - NOMINALYT[j]] + 1 < IleM[i]) {
                    IleM[i] = IleM[i - NOMINALYT[j]] + 1;
                    // Kopiujemy rozwiązanie dla kwoty (i - NOMINALYT[j])
                    for (k = 0; k < N; k++) {
                        ResztaM[i][k] = ResztaM[i - NOMINALYT[j]][k];
                    }
                    // Dodajemy jedną monetę nominału j
                    ResztaM[i][j]++;
                }
            }
        }
    }

    // Kopiujemy wynik do tablicy Reszta
    for (i = 0; i < N; i++) Reszta[i] = ResztaM[KWOTA][i];
    return IleM[KWOTA];
}

int main() {
    int Reszta[N]; // tablica do przechowania wyniku

    cout << "=== PROGRAM WYDAWANIA RESZTY ===" << endl;
    cout << "Program oblicza minimalną liczbę monet potrzebnych do wydania reszty." << endl;
    cout << "Dostępne nominały: ";
    for(int i = 0; i < N; i++) {
        cout << NOMINALYT[i];
        if(i < N-1) cout << ", ";
    }
    cout << " gr" << endl;
    cout << "Kwota do wydania: " << KWOTA << " gr" << endl;
    cout << "=================================" << endl;

    int minMonet = IleMonet(Reszta);

    if(minMonet <= KWOTA) {
        cout << "Minimalna liczba monet: " << minMonet << endl;
        cout << "Rozkład monet:" << endl;
        for(int i = 0; i < N; i++) {
            if(Reszta[i] > 0) {
                cout << "  " << NOMINALYT[i] << " gr: " << Reszta[i] << " monet" << endl;
            }
        }
    } else {
        cout << "Nie można wydać reszty używając dostępnych nominałów!" << endl;
    }

    return 0;
}