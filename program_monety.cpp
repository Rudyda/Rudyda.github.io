#include <iostream>
using namespace std;

const int KWOTA = 4;

int IleMonet(int Reszta[]) {
    int i, j, k;
    int IleM[KWOTA+1];
    int ResztaM[KWOTA+1][N];
    IleM[0] = 0;

    for (i=0; i<N; i++) ResztaM[0][i] = 0;
    for (i=1; i<=KWOTA; i++) IleM[i] = KWOTA+1;
    for (i=1; i<=KWOTA; i++) {
        for (j=0; j<N; j++) {
            if (NOMINALYT[j] <= i) {
                if (IleM[i-NOMINALYT[j]] < IleM[i]) {
                    IleM[i] = IleM[i-NOMINALYT[j]] + 1;
                    for (k=0; k<N; k++) {
                        ResztaM[i][k] = ResztaM[i-NOMINALYT[j]][k];
                    }
                    ResztaM[i][j]++;
                }
            }
        }
    }

    for (i=0; i<N; i++) Reszta[i] = ResztaM[KWOTA][i];
    return IleM[KWOTA];
}

int main() {
    // Przykład użycia funkcji IleMonet
    const int N = 4; // liczba różnych nominałów
    int NOMINALYT[N] = {1, 2, 5, 10}; // dostępne nominały monet
    int Reszta[N]; // tablica do przechowania wyniku

    cout << "Program oblicza minimalną liczbę monet potrzebnych do wydania reszty." << endl;
    cout << "Dostępne nominały: ";
    for(int i = 0; i < N; i++) {
        cout << NOMINALYT[i] << " ";
    }
    cout << endl;
    cout << "Kwota do wydania: " << KWOTA << endl;

    int minMonet = IleMonet(Reszta);

    cout << "Minimalna liczba monet: " << minMonet << endl;
    cout << "Rozkład monet:" << endl;
    for(int i = 0; i < N; i++) {
        if(Reszta[i] > 0) {
            cout << "Nominał " << NOMINALYT[i] << ": " << Reszta[i] << " monet" << endl;
        }
    }

    return 0;
}