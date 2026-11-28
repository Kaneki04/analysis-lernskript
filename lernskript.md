# Mündliche Prüfung · 2. Semester
@subtitle Analysis · Mündliche Wiederholungsprüfung
Mein Ziel: Ich möchte nicht nur Formeln auswendig lernen, sondern verstehen, was ich berechne, warum ich es berechne und wie ich bei einer anderen Aufgabenstellung selbstständig vorgehen kann.
## Aufgabe 1A – Geometrische Reihe
### Aufgabenstellung
„Man bestimme die Werte folgender beider Reihen.“ (Teil A)
$$S=\sum_{k=0}^{\infty}\frac{(-5)^{2k-3}}{4^{3\cdot k\cdot 2}}$$
@formulas
@rule Geometrische Reihe
$$S=\sum_{k=0}^{\infty}a\cdot q^k=\frac{a}{1-q},\qquad |q|<1$$
a ist das erste Glied, q der Faktor von einem Glied zum nächsten. Erst a und q finden, dann die Konvergenz prüfen und S berechnen.
@rule Quotient
$$q=\frac{a_{k+1}}{a_k}\quad(a_k\ne0)$$
@endformulas
### Was wollen wir herausfinden?
Wir wollen wissen, ob die Reihe konvergiert und gegen welchen Wert sie konvergiert. Das heißt: Wenn wir unendlich viele Glieder addieren, gegen welche Zahl nähert sich die Summe an?
### 1. Die Reihe erkennen
Zuerst müssen wir identifizieren, was für eine Reihe vorliegt. In diesem Fall ist es eine geometrische Reihe. Wir wollen unseren Ausdruck in die Form $a\cdot q^k$ bringen, damit wir $a$ und $q$ erkennen können.
$$S=\sum_{k=0}^{\infty}a\cdot q^k=\frac{a}{1-q},\qquad |q|<1$$
$a$ ist das erste Reihenglied (bei $k=0$), $q$ ist der Faktor, mit dem wir von einem Glied zum nächsten kommen.
### 2. Vereinfachen und a sowie q finden
$$(-5)^{2k-3}=\frac{(-5)^{2k}}{(-5)^3}=\frac{25^k}{-125}$$
$$4^{3\cdot k\cdot 2}=4^{6k}=(4^6)^k=4096^k$$
$$\frac{25^k}{-125\cdot4096^k}=-\frac{1}{125}\left(\frac{25}{4096}\right)^k$$
$$\boxed{a=-\frac{1}{125}},\qquad\boxed{q=\frac{25}{4096}}$$
### 3. Konvergenz prüfen und S berechnen
Nachdem wir $a$ und $q$ gefunden haben, prüfen wir zuerst, ob $|q|<1$ gilt. Erst dann dürfen wir die Formel für die unendliche geometrische Reihe verwenden.
$$\left|\frac{25}{4096}\right|<1\quad\Longrightarrow\quad\text{Die Reihe konvergiert.}$$
$$S=\frac{-\frac{1}{125}}{1-\frac{25}{4096}}$$
$$S=-\frac{1}{125}\cdot\frac{4096}{4071}$$
!$$S=-\frac{4096}{508875}\approx-0{,}008049$$
Das Ergebnis ist der Wert, dem sich die Summe immer weiter annähert, wenn wir immer mehr Glieder addieren.
## Aufgabe 1B – Partialbruchzerlegung und Teleskopsumme
### Aufgabenstellung
$$S=\sum_{k=0}^{\infty}\frac{1}{(k+3)(k+5)}$$
@formulas
@rule Partialbruchzerlegung
$$\frac{1}{(k+a)(k+b)}=\frac{A}{k+a}+\frac{B}{k+b}$$
Mit dem gemeinsamen Nenner multiplizieren und A und B durch Einsetzen der passenden k-Werte bestimmen. Die Faktoren müssen verschieden sein.
@rule Teleskopsumme
$$d=b-a$$
Bei positiven ganzen Zahlen b > a bleiben d Anfangsbrüche und d Endbrüche übrig, sofern genügend Glieder vorhanden sind. Die letzten d Indizes sind N−(d−1), …, N. Die Endbrüche gehen für N gegen unendlich gegen null.
$$S=\lim_{N\to\infty}S_N$$
@endformulas
### 1. Partialbruchzerlegung
Wir haben im Nenner ein Produkt aus zwei Faktoren: $(k+3)$ und $(k+5)$. Wir schreiben den ursprünglichen Bruch als Summe zweier Brüche und suchen die unbekannten Koeffizienten $A$ und $B$.
Allgemein:
$$\frac{1}{(k+a)(k+b)}=\frac{A}{k+a}+\frac{B}{k+b}$$
$$\frac{1}{(k+3)(k+5)}=\frac{A}{k+3}+\frac{B}{k+5}$$
Wir multiplizieren beide Seiten mit dem gemeinsamen Nenner, damit die Brüche verschwinden.
$$1=A(k+5)+B(k+3)$$
Um $A$ und $B$ zu finden, setzen wir die Werte für $k$ ein, bei denen jeweils eine Klammer null wird. So bleibt immer nur eine Unbekannte übrig.
$$k=-3:\quad 1=A\cdot2+B\cdot0\quad\Rightarrow\quad A=\frac12$$
$$k=-5:\quad 1=A\cdot0+B\cdot(-2)\quad\Rightarrow\quad B=-\frac12$$
Jetzt setzen wir $A$ und $B$ in die Partialbruchzerlegung ein und klammern $1/2$ aus.
$$\frac{1}{(k+3)(k+5)}=\frac12\left(\frac1{k+3}-\frac1{k+5}\right)$$
### 2. Teleskop: Die ersten Brüche finden, die übrig bleiben
Wir schreiben die ersten Glieder aus, um zu sehen, welche Brüche sich gegenseitig aufheben. Das funktioniert wie eine Treppe: Ein negativer Bruch taucht weiter unten wieder als positiver Bruch auf.
@visual telescope
Beispiel: $-\frac15+\frac15=0$; $-\frac16+\frac16=0$; $-\frac17+\frac17=0$. Das Muster setzt sich fort. Der Faktor $\frac12$ steht vor der gesamten Summe.
Am Anfang bleiben nur $+\frac13$ und $+\frac14$ übrig.
Wichtig: Am Anfang interessieren uns nur die ersten Brüche, die nicht wegfallen. Sobald wir diese erkannt haben, konzentrieren wir uns ausschließlich auf die letzten Brüche mit $N$.
### 3. Die letzten Brüche mit N finden
Wir berechnen die Differenz zwischen den beiden Verschiebungen:
$$d=b-a=5-3=2$$
Deshalb bleiben am Anfang zwei positive und am Ende zwei negative Brüche übrig (für $N\ge1$).
Die Teilsumme $S_N$ endet bei $k=N$. Weil zwei negative Brüche übrig bleiben, setzen wir in den negativen Bruch $-\frac1{k+5}$ die letzten zwei $k$-Werte ein: $N-1$ und $N$.
$$k=N-1:\quad -\frac1{(N-1)+5}=-\frac1{N+4}$$
$$k=N:\quad -\frac1{N+5}$$
$$S_N=\frac12\left(\frac13+\frac14-\frac1{N+4}-\frac1{N+5}\right)$$
#### Allgemeines Muster
Bei $d=b-a>0$ betrachten wir die letzten $d$ Indizes: $N-(d-1),\ldots,N-2,N-1,N$. Bei $d=1$ nur $N$; bei $d=2$ die Werte $N-1,N$; bei $d=3$ die Werte $N-2,N-1,N$. Die Anzahl der letzten Brüche ist genau $d$ (wenn genügend Glieder vorhanden sind).
Beispiel $d=3$: $-\frac1{k+6}$, $k=N-2,N-1,N$.
$$\Rightarrow -\frac1{N+4},\quad-\frac1{N+5},\quad-\frac1{N+6}$$
### 4. Den Grenzwert berechnen
Jetzt betrachten wir die unendliche Reihe. Dafür lassen wir $N$ gegen unendlich gehen. Die ersten beiden Brüche sind konstant und bleiben stehen. Nur die letzten Brüche hängen von $N$ ab.
$$\lim_{N\to\infty}\frac1{N+4}=0$$
$$\lim_{N\to\infty}\frac1{N+5}=0$$
Wir ersetzen die Grenzwerte in der Teilsumme durch null und berechnen die verbleibenden Brüche.
$$S=\lim_{N\to\infty}S_N=\frac12\left(\frac13+\frac14-0-0\right)$$
$$S=\frac12\left(\frac4{12}+\frac3{12}\right)=\frac12\cdot\frac7{12}$$
!$$S=\frac7{24}\approx0{,}2917$$
Das ist der Wert, gegen den die unendliche Reihe konvergiert.
### Mein Schema für die Prüfung
Partialbruchzerlegung → A und B berechnen → erste Glieder ausschreiben → nicht wegfallende Anfangsbrüche finden → Differenz d bestimmen → letzte d Indizes einsetzen → Grenzwert bilden → übrige Brüche addieren.
@source Grundlage: analysis(3).pdf, Seiten 3–8. Persönliche Erklärung in eigenen Worten, sprachlich und mathematisch präzisiert.
## Aufgabe 2 – Quotientenkriterium
### Aufgabenstellung
Man überprüfe mit dem Quotientenkriterium, für welche Zahlen q folgende Reihe konvergiert.
$$\sum_{k=0}^{\infty}(k+1)\cdot k\cdot q^k$$
@formulas
@rule Quotientenkriterium
$$\boxed{L=\lim_{k\to\infty}\left|\frac{a_{k+1}}{a_k}\right|}$$
$$\begin{array}{ll}L<1&\text{absolut konvergent}\\ L>1&\text{divergent}\\ L=1&\text{keine Aussage möglich}\end{array}$$
L berechnen und in die Regel einsetzen. Die Quotienten müssen für hinreichend große k definiert sein.
@rule Nullfolgenkriterium
$$a_k\not\to0\ \Longrightarrow\ \sum_{k=0}^{\infty}a_k\text{ divergiert}$$
Bei L = 1 die Randfälle separat prüfen. Gehen die Glieder gegen null, ist Konvergenz allein dadurch noch nicht bewiesen.
@endformulas
### 1. Was wollen wir herausfinden?
Wir wollen nicht den Wert der Summe berechnen, sondern herausfinden, für welche Werte von $q$ die Partialsummen einen endlichen Grenzwert besitzen. $q$ ist der unbekannte Parameter, $k$ läuft gegen unendlich.
Das Quotientenkriterium untersucht, wie stark sich der Betrag eines Gliedes im Vergleich zum vorherigen Glied langfristig verändert.
$$\boxed{L=\lim_{k\to\infty}\left|\frac{a_{k+1}}{a_k}\right|}$$
$$\begin{array}{ll}L<1&\text{absolut konvergent}\\ L>1&\text{divergent}\\ L=1&\text{keine Aussage möglich}\end{array}$$
Bei $L=1$ den Randfall separat prüfen.
### 2. Den Grenzwert L berechnen
$$a_k=(k+1)\cdot k\cdot q^k$$
$$a_{k+1}=(k+2)\cdot(k+1)\cdot q^{k+1}$$
Wir ersetzen jedes $k$ durch $k+1$, um das nächste Glied zu erhalten. Dann teilen wir das nächste Glied durch das aktuelle Glied und vereinfachen (für $q\neq0$ und $k\ge1$).
@visual quotient
$$\begin{aligned}L&=\lim_{k\to\infty}\left|\frac{(k+2)(k+1)q^{k+1}}{(k+1)kq^k}\right|\\[6pt]&=\lim_{k\to\infty}\left|\frac{k+2}{k}\cdot q\right|\\[6pt]&=\lim_{k\to\infty}\left|\left(1+\frac2k\right)\cdot q\right|\end{aligned}$$
$2/k$ geht gegen null, weil $k$ immer größer wird. $q$ bleibt konstant, solange wir den Grenzwert berechnen.
!$$L=|q|$$
### 3. Was mache ich mit L = |q|?
Das ist der entscheidende Schritt: Ich habe L berechnet. Jetzt setze ich das Ergebnis einfach in die feste Regel $L<1$ ein. Ich muss keinen weiteren Grenzwert berechnen.
$$L<1\quad\Rightarrow\quad |q|<1\quad\Rightarrow\quad -1<q<1$$
Der Betrag bedeutet Abstand von null. Deshalb gehören sowohl negative als auch positive Zahlen zwischen −1 und 1 zum Intervall.
### Übungsbeispiele: L in die Regel einsetzen
$$\begin{aligned}L=|2q|&\Rightarrow |2q|<1\\&\Rightarrow |q|<\frac12\\&\Rightarrow -\frac12<q<\frac12\end{aligned}$$
$$\begin{aligned}L=|5q|&\Rightarrow |5q|<1\\&\Rightarrow |q|<\frac15\\&\Rightarrow -\frac15<q<\frac15\end{aligned}$$
$$\begin{aligned}L=|4q|&\Rightarrow |4q|<1\\&\Rightarrow |q|<\frac14\\&\Rightarrow -\frac14<q<\frac14\end{aligned}$$
Merke: Den Betrag nicht weglassen! Sonst würde ich fälschlicherweise auch sehr große negative Zahlen zulassen.
Für die Originalaufgabe: $-1<q<1$ ($q=0$ ergibt direkt die Nullreihe; das Glied bei k = 0 ist als konstantes Nullglied zu verstehen).
Für $|q|>1$ ist die Reihe divergent. Die beiden Randfälle $q=-1$ und $q=1$ müssen noch separat untersucht werden, da dort $L=1$ gilt.
@source Grundlage: analysis(3).pdf, Seiten 9–12. Zusätzliche Übungsbeispiele aus unserer Besprechung.
### Ergänzung zu Aufgabe 2: Randfälle
Bei $q=1$ und $q=-1$ gilt $L=|q|=1$. Das Quotientenkriterium liefert hier keine Aussage. Deshalb setze ich beide Werte in das ursprüngliche Reihenglied $a_k=(k+1)kq^k$ ein.
$$q=1:\quad a_k=(k+1)k\quad\longrightarrow\quad 0,2,6,12,20,\ldots$$
$$q=-1:\quad a_k=(k+1)k(-1)^k\quad\longrightarrow\quad 0,-2,6,-12,20,\ldots$$
In beiden Fällen gehen die einzelnen Glieder nicht gegen null. Nach dem Nullfolgenkriterium divergiert die Reihe. Dass Glieder gegen null gehen, wäre dagegen allein noch kein Beweis für Konvergenz.
!$$q\in(-1,1)$$
## Aufgabe 3 – Regel von L'Hospital
### Aufgabenstellung
Mit der Regel von L'Hospital bestimme man den Wert von folgendem unbestimmten Ausdruck.
$$\lim_{x\to0}\frac{x\cdot\sin(x)}{\cos(x)-1}$$
@formulas
@rule Regel von L'Hospital
$$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}$$
Bei den unbestimmten Formen 0/0 oder ∞/∞ unter den Voraussetzungen der Regel Zähler und Nenner getrennt ableiten. Erneut einsetzen und bei Bedarf wiederholen.
@rule Produktregel
$$(uv)'=u'v+uv'$$
@rule Wichtige Ableitungen
$$(x)'=1,\quad(c)'=0,\quad(\sin x)'=\cos x,\quad(\cos x)'=-\sin x$$
@endformulas
### 1. Was ist das Ziel?
Ich will den Grenzwert eines Bruchs berechnen. Zuerst setze ich den Wert ein, gegen den x läuft. Hier gilt $\sin(0)=0$ und $\cos(0)=1$.
$$\frac{0\cdot\sin(0)}{\cos(0)-1}=\frac00$$
$0/0$ bezeichnet hier nur die unbestimmte Grenzwertform, keinen definierten Zahlenwert. Bei $0/0$ oder $\infty/\infty$ kann ich unter den Voraussetzungen von L'Hospital den Zähler und den Nenner getrennt ableiten. Ich verwende NICHT die Quotientenregel.
$$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}$$
### 2. Erste Ableitung
$$f(x)=x\sin(x),\qquad g(x)=\cos(x)-1$$
Im Zähler brauche ich die Produktregel: $(u\cdot v)'=u'v+uv'$.
$$f'(x)=1\cdot\sin(x)+x\cos(x)=\sin(x)+x\cos(x)$$
$$g'(x)=-\sin(x)$$
$$\lim_{x\to0}\frac{\sin(x)+x\cos(x)}{-\sin(x)}$$
$$\frac{0+0\cdot1}{-0}=\frac00$$
Es ist immer noch $0/0$. Daher darf ich die Regel erneut anwenden.
### 3. Zweite Ableitung
$$f''(x)=\cos(x)+\cos(x)-x\sin(x)=2\cos(x)-x\sin(x)$$
$$g''(x)=-\cos(x)$$
$$\lim_{x\to0}\frac{2\cos(x)-x\sin(x)}{-\cos(x)}$$
$$=\frac{2\cdot1-0\cdot0}{-1}$$
!$$\boxed{-2}$$
Mein Schema: Einsetzen → unbestimmten Ausdruck erkennen → Zähler und Nenner getrennt ableiten → erneut einsetzen → bei Bedarf wiederholen.
@source Grundlage: analysis(3).pdf, Seiten 13–16.
## Aufgabe 4 – Taylor-Reihe
### Aufgabenstellung
Man entwickle die rationale Funktion h(x) an der Stelle 0 in einer Taylor-Reihe.
$$h(x)=\frac{x+1}{(x+3)(x-3)}$$
@formulas
@rule Allgemeine Taylor-Reihe an der Entwicklungsstelle 0
$$\boxed{f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(0)}{n!}\cdot x^n}$$
n-mal ableiten, 0 einsetzen, durch n! teilen und mit x hoch n multiplizieren. Die Gleichheit gilt, wo die Taylor-Reihe die Funktion darstellt.
@rule Geometrische Reihe rückwärts anwenden
$$\frac1{1-q}=\sum_{n=0}^{\infty}q^n=1+q+q^2+q^3+\cdots,\quad |q|<1$$
Den Bruch in die Form a/(1−q) bringen. Den äußeren Faktor a zunächst stehen lassen. q erkennen, einsetzen, ausmultiplizieren und das Muster finden.
@rule Konvergenzbedingung
$$|q|<1$$
Das zuvor identifizierte q einsetzen, nach x auflösen und die Randpunkte separat prüfen.
@endformulas
### 1. Was will ich überhaupt berechnen?
Ich will eine Funktion in eine unendliche Summe von Potenzen von x umwandeln. Das Ergebnis ist keine einzelne Zahl, sondern eine andere Darstellung derselben Funktion innerhalb des Konvergenzbereichs.
$$h(x)=a_0+a_1x+a_2x^2+a_3x^3+\cdots$$
Die allgemeine Taylor-Formel an der Entwicklungsstelle 0 lautet (wenn die Taylor-Reihe die Funktion darstellt):
$$\boxed{f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(0)}{n!}\cdot x^n}$$
$f^{(n)}(0)$ bedeutet: n-mal ableiten und erst dann $x=0$ einsetzen. Bei $n=0$ nehme ich die ursprüngliche Funktion. $n!$ ist die Fakultät, und $0!=1$. Das $x^n$ am Ende bleibt stehen.
### Beispiel: Taylor-Reihe von eˣ
Bei $f(x)=e^x$ sind alle Ableitungen wieder $e^x$. Wenn ich darin $x=0$ einsetze, erhalte ich immer $e^0=1$.
@visual taylor-derivatives
Erst ableiten, dann 0 einsetzen. Die grüne 1 ist in diesem Beispiel der Wert der Ableitung im Zähler der Taylor-Formel. Bei anderen Funktionen kann dieser Wert anders sein. Jetzt setzen wir die Ergebnisse in die Taylor-Formel ein.
$$n=0:\quad\frac{f(0)}{0!}x^0=\frac11\cdot1=1$$
$$n=1:\quad\frac{f'(0)}{1!}x=\frac11\cdot x=x$$
$$n=2:\quad\frac{f''(0)}{2!}x^2=\frac{x^2}{2}$$
$$n=3:\quad\frac{f'''(0)}{3!}x^3=\frac{x^3}{6}$$
$$n=4:\quad\frac{f^{(4)}(0)}{4!}x^4=\frac{x^4}{24}$$
!$$e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+\frac{x^4}{24}+\cdots$$
Bei unserer Prüfungsaufgabe gibt es aber einen viel einfacheren Weg: Wir können eine bereits bekannte Reihe verwenden, statt viele komplizierte Ableitungen zu berechnen.
### 2. Warum sind die geometrische Reihe und der Bruch gleich?
Das war der wichtigste Punkt, den ich zuerst verstehen musste. Die Summe ist nicht eine unendliche Addition von $1/(1-q)$. Es ist die Summe von $q^n$. Der Bruch $1/(1-q)$ ist das Ergebnis dieser Summe.
$$\underbrace{\sum_{n=0}^{\infty}q^n}_{\text{Summe}}=\underbrace{1+q+q^2+q^3+\cdots}_{\text{Ausgeschrieben}}=\underbrace{\frac1{1-q}}_{\text{Ergebnis}},\qquad |q|<1$$
Woher kommt die Formel? Ich nehme zunächst eine endliche Summe bis N und multipliziere sie mit q. Dann subtrahiere ich beide Gleichungen.
$$\begin{array}{rcl}S_N&=&1+q+q^2+\cdots+q^N\\ qS_N&=&\phantom{1+{}}q+q^2+\cdots+q^N+q^{N+1}\end{array}$$
$$S_N-qS_N=1-q^{N+1}$$
$$S_N(1-q)=1-q^{N+1}$$
$$S_N=\frac{1-q^{N+1}}{1-q}$$
Wenn $|q|<1$, geht $q^{N+1}$ für $N\to\infty$ gegen null. Deshalb bleibt nur der Bruch $1/(1-q)$ übrig.
!$$S=\frac1{1-q}$$
Konkretes Zahlenbeispiel: $q=\frac12$. Die Summe $1+\frac12+\frac14+\frac18+\cdots$ nähert sich immer weiter der Zahl 2. Der Bruch ergibt genau dasselbe:
$$\frac1{1-\frac12}=2$$
In Aufgabe 1 haben wir eine unendliche Summe in einen Bruch umgewandelt. In Aufgabe 4 machen wir das Gegenteil. Es ist dieselbe Formel, nur in die andere Richtung.
### 3. Wie erkenne ich q?
$q$ ist hier einfach ein Platzhalter für den gesamten Ausdruck, der nach der 1 mit einem Minuszeichen im Nenner steht. Wenn ich $q$ erkenne, setze ich diesen Ausdruck in jedes $q^n$ der geometrischen Reihe ein.
$$\frac1{1-x}:\quad q=x\quad\Rightarrow\quad 1+x+x^2+x^3+\cdots$$
$$\begin{aligned}\frac1{1-2x}:\quad q&=2x\\&\Rightarrow 1+(2x)+(2x)^2+\cdots\\&=1+2x+4x^2+\cdots\end{aligned}$$
$$\begin{aligned}\frac1{1-x^2}:\quad q&=x^2\\&\Rightarrow 1+(x^2)+(x^2)^2+\cdots\\&=1+x^2+x^4+\cdots\end{aligned}$$
Diese Gleichheiten gelten jeweils nur für $|q|<1$. Ich ersetze zuerst q in der Summe und entwickle dann die einzelnen Summenglieder für $n=0,1,2,\ldots$
### 4. Originalaufgabe: Nenner umformen
$$h(x)=\frac{x+1}{(x+3)(x-3)}$$
Ich brauche die Form $1/(1-q)$. Zuerst multipliziere ich den Nenner aus. Die binomische Formel $(a+b)(a-b)=a^2-b^2$ hilft dabei.
$$(x+3)(x-3)=x^2-9$$
$$h(x)=\frac{x+1}{x^2-9}$$
Jetzt klammere ich −9 aus, weil ich im Nenner eine 1 haben möchte.
$$x^2-9=-9\left(1-\frac{x^2}{9}\right)$$
Kontrolle: $-9\cdot1=-9$ und $-9\cdot\left(-\frac{x^2}{9}\right)=x^2$. Die Umformung ist also richtig.
$$h(x)=\frac{x+1}{-9\left(1-\frac{x^2}{9}\right)}$$
$$h(x)=\underbrace{-\frac{x+1}{9}}_{\text{stehen lassen}}\cdot\underbrace{\frac1{1-\frac{x^2}{9}}}_{\text{Reihe}}$$
Den ersten Faktor $-(x+1)/9$ lasse ich vorerst stehen. Nur den zweiten Faktor wandle ich in eine Reihe um.
### 5. q identifizieren und einsetzen
$$\begin{aligned}\text{Allgemeine Formel:}&\quad \frac1{1-\color{#487fc1}{q}}\\[8pt]\text{Unsere Funktion:}&\quad\frac1{1-\color{#487fc1}{\frac{x^2}{9}}}\end{aligned}$$
!$$q=\frac{x^2}{9}$$
Das q wird nicht extra berechnet. Ich erkenne es durch direkten Vergleich der beiden Nenner. Genau dieses q verwende ich später auch für den Konvergenzradius.
$$\frac1{1-\frac{x^2}{9}}=\sum_{n=0}^{\infty}\left(\frac{x^2}{9}\right)^n$$
$$\begin{array}{rcl}n=0:&\left(\frac{x^2}{9}\right)^0&=1\\[5pt]n=1:&\left(\frac{x^2}{9}\right)^1&=\frac{x^2}{9}\\[5pt]n=2:&\left(\frac{x^2}{9}\right)^2&=\frac{x^4}{81}\\[5pt]n=3:&\left(\frac{x^2}{9}\right)^3&=\frac{x^6}{729}\end{array}$$
$$\frac1{1-\frac{x^2}{9}}=1+\frac{x^2}{9}+\frac{x^4}{81}+\frac{x^6}{729}+\cdots$$
Jetzt hole ich den ersten Faktor wieder dazu.
$$h(x)=-\frac{x+1}{9}\left(1+\frac{x^2}{9}+\frac{x^4}{81}+\cdots\right)$$
### 6. Ausmultiplizieren
$$h(x)=-\frac19(x+1)\left(1+\frac{x^2}{9}+\frac{x^4}{81}+\cdots\right)$$
Ich multipliziere $x+1$ mit jedem einzelnen Summenglied. Den Faktor $-1/9$ lasse ich bis zum Schluss außen stehen.
$$(x+1)\cdot1=x+1$$
$$(x+1)\cdot\frac{x^2}{9}=\frac{x^3}{9}+\frac{x^2}{9}$$
$$(x+1)\cdot\frac{x^4}{81}=\frac{x^5}{81}+\frac{x^4}{81}$$
$$h(x)=-\frac19\left(1+x+\frac{x^2}{9}+\frac{x^3}{9}+\frac{x^4}{81}+\frac{x^5}{81}+\cdots\right)$$
Jetzt multipliziere ich jedes Glied mit $-1/9$.
!$$h(x)=-\frac19-\frac{x}{9}-\frac{x^2}{81}-\frac{x^3}{81}-\frac{x^4}{729}-\frac{x^5}{729}-\cdots$$
### 7. Muster erkennen und als Summe schreiben
Die Exponenten im Zähler steigen um eins. Jeweils zwei aufeinanderfolgende Potenzen haben denselben Nenner. Ich gruppiere die Glieder paarweise und erkenne die allgemeine Form.
@visual taylor-pattern
$$\text{Allgemein:}\quad\frac{x^{2n}+x^{2n+1}}{9^{n+1}}$$
!$$h(x)=-\sum_{n=0}^{\infty}\frac{x^{2n}+x^{2n+1}}{9^{n+1}}$$
### 8. Konvergenzradius berechnen
Die geometrische Formel gilt nur, wenn $|q|<1$. Woher kommt q? Aus Schritt 5: Dort habe ich $1/(1-x^2/9)$ mit $1/(1-q)$ verglichen.
$$q=\frac{x^2}{9}$$
$$|q|<1$$
$$\left|\frac{x^2}{9}\right|<1$$
Da $x^2$ nicht negativ sein kann, kann ich den Betrag hier weglassen. Dann multipliziere ich mit 9.
$$\frac{x^2}{9}<1\quad\Rightarrow\quad x^2<9\quad\Rightarrow\quad |x|<3\quad\Rightarrow\quad -3<x<3$$
Bei $x=\pm3$ ist der ursprüngliche Nenner null; auch die Reihenglieder gehen dort nicht gegen null. Die Randpunkte gehören nicht zum Konvergenzintervall.
!$$x\in(-3,3),\qquad R=3$$
### Mein Schema für die Prüfung
Nenner vereinfachen → konstanten Faktor ausklammern → Form $1/(1-q)$ erkennen → q identifizieren → geometrische Reihe einsetzen → Potenzen vereinfachen → ausmultiplizieren → Muster als Summe schreiben → $|q|<1$ lösen und Randpunkte prüfen.
@source Grundlage: analysis(3).pdf, Seiten 17–21. Herleitung der geometrischen Formel und Beispiele aus unserer Besprechung.
### Persönlicher Übungsbedarf – Aufgabe 4
Ich habe die Idee und die Formeln der Taylor-Reihe verstanden. Meine Schwierigkeiten liegen noch in zwei konkreten Rechenschritten. Diese trainiere ich gezielt, nachdem ich alle sieben Prüfungsaufgaben verstanden habe.
#### 1. Brüche in die Form a/(1−q) umformen (hohe Priorität)
Ausklammern, Vorzeichen, binomische Formeln und Brüche umformen, bis im Nenner $1-q$ steht. Anschließend a (bzw. den äußeren Faktor) und q selbstständig erkennen. Der äußere Faktor darf auch von x abhängen.
$$\frac{x+1}{x^2-9}=-\frac{x+1}{9}\cdot\frac1{1-\frac{x^2}{9}}$$
#### 2. Muster erkennen und die Summenformel selbst aufstellen (hohe Priorität)
Aus ausgeschriebenen Taylor-Reihen die Regel für die Exponenten, Nenner, Vorzeichen und wiederkehrenden Gruppen ableiten. Die ersten Glieder mit $n=0,1,2,\ldots$ beschriften, eine allgemeine Formel in n finden und durch Einsetzen überprüfen.
$$-\frac19-\frac{x}{9}-\frac{x^2}{81}-\frac{x^3}{81}-\frac{x^4}{729}-\frac{x^5}{729}-\cdots$$
$$\Downarrow\quad\text{paarweise gruppieren}$$
$$-\sum_{n=0}^{\infty}\frac{x^{2n}+x^{2n+1}}{9^{n+1}}$$
Trainingsziel: Beide Schritte ohne Lösungsvorlage und auch bei veränderten Aufgaben sicher durchführen. Jetzt zunächst mit Aufgabe 5 fortfahren.
## Aufgabe 5 – Methode der kleinsten Quadrate
### Aufgabenstellung
„Man approximiere das Polynom p(x) über dem Intervall [1,3] durch ein Polynom q(x) dritten Grades im Sinne der kleinsten Quadrate.“
$$p(x)=x^4+1,\quad x\in[1,3]$$
$$q(x)=ax^3+bx^2+cx+d$$
@formulas
@rule Methode der kleinsten Quadrate
$$E=\int\limits_a^b[p(x)-q(x)]^2\,dx\to\min$$
$$\int\limits_a^b[p(x)-q(x)]x^j\,dx=0,\quad j=0,1,2,3$$
Bei einem Polynom dritten Grades entstehen vier Gleichungen für vier unbekannte Koeffizienten. Hier sind a und b in den Integralgrenzen die Grenzen des Intervalls.
@rule Integral über das symmetrische Intervall
$$\int\limits_{-1}^{1}t^n\,dt=0\quad\text{für ungerades n}$$
$$\int\limits_{-1}^{1}t^n\,dt=\frac{2}{n+1}\quad\text{für gerades n}$$
Ungerade Potenzen verschwinden bei der Integration über dieses Intervall. Gerade Potenzen werden durch den jeweiligen Tabellenwert ersetzt.
@endformulas
### 1. Was ist das Ziel?
Wir sollen p(x) durch ein Polynom dritten Grades annähern. Die vier Koeffizienten sind unbekannt. Wir minimieren den gesamten quadrierten Fehler auf dem Intervall, nicht nur den Fehler an einer einzelnen Stelle.
### 2. Mittelpunkt finden und Intervall verschieben
$$\frac{1+3}{2}=2$$
$$t=x-2,\quad x=t+2,\quad dx=dt$$
@visual least-squares-shift
Wir verschieben das Intervall um 2 nach links, damit es symmetrisch um 0 liegt. Nur dadurch erhalten wir für dieses Beispiel das einfache Intervall von −1 bis 1. Bei anderen Intervalllängen führt das bloße Verschieben nicht zwingend zu diesen Grenzen.
### 3. p(x) durch P(t) ersetzen und vereinfachen
Überall, wo x steht, setze ich t+2 ein.
$$P(t)={(t+2)}^4+1$$
$${(t+2)}^4=t^4+4\cdot2t^3+6\cdot4t^2+4\cdot8t+16$$
!$$P(t)=t^4+8t^3+24t^2+32t+17$$
Das gesuchte Polynom schreibe ich jetzt mit t und den neuen unbekannten Koeffizienten A, B, C, D.
$$Q(t)=A+Bt+Ct^2+Dt^3$$
### 4. Integraltabelle erstellen
#### 1. Woher kommen die Potenzen?
P(t) hat als höchste Potenz t⁴. Q(t) hat als höchste Potenz t³. Wir bilden die Differenz R(t) = P(t) − Q(t), deren höchste Potenz weiterhin t⁴ ist.
Später multiplizieren wir R(t) mit 1, t, t² und t³, weil das gesuchte Polynom dritten Grades ist. Der größte mögliche Exponent entsteht bei der Multiplikation mit t³: 4 + 3 = 7. Deshalb erstellen wir die Integraltabelle für n = 0 bis 7. Die Exponenten werden beim Multiplizieren der Potenzen addiert, nicht beim Addieren der Polynome.
@visual least-squares-max-exponent
Die Koeffizienten bleiben beim Integrieren als Faktoren erhalten. Wir berechnen deshalb jeden Tabellenwert einmal und verwenden ihn für alle vier Gleichungen.
#### 2. Wie berechne ich die Tabellenwerte?
Mit der Potenzregel der Integration: Exponent um 1 erhöhen, durch den neuen Exponenten teilen. Danach die obere Grenze 1 einsetzen und den Wert an der unteren Grenze −1 abziehen.
Warum berechnen wir nur n = 0 bis n = 7? Wie oben gezeigt, ist die höchste Potenz in R(t) gleich t⁴. Der größte Multiplikator ist t³. Beim Multiplizieren addieren wir die Exponenten: t⁴ · t³ = t⁴⁺³ = t⁷. Deshalb brauchen wir für die vier Gleichungen nur die Integrale der Potenzen von t⁰ bis t⁷. Höhere Potenzen kommen nicht vor.
Wir berechnen also die Tabellenwerte für n = 0, 1, 2, 3, 4, 5, 6, 7. Die Reihenfolge ist nicht vorgeschrieben.
@visual least-squares-integrals
### 5. Fehlerfunktion R(t) bilden
$$R(t)=P(t)-Q(t)$$
$$R(t)=t^4+8t^3+24t^2+32t+17-A-Bt-Ct^2-Dt^3$$
Wir wollen die vier unbekannten Koeffizienten finden. Die allgemeine Formel in der neuen Variablen lautet:
$$\int\limits_{-1}^{1}R(t)t^j\,dt=0,\quad j=0,1,2,3$$
Ich nehme immer dieselbe Fehlerfunktion R(t), multipliziere sie nacheinander mit 1, t, t² und t³, streiche erst danach die ungeraden Potenzen und setze die Integraltabelle ein. Die Gleichung muss jeweils null ergeben.
### 6. Erste Gleichung: j = 0, mit 1 multiplizieren
@visual least-squares-0
$$\int\limits_{-1}^{1}(t^4+24t^2+17-A-Ct^2)\,dt=0$$
$$\frac25+24\cdot\frac23+17\cdot2-2A-C\cdot\frac23=0$$
$$\frac25+16+34-2A-\frac{2C}{3}=0$$
Die Konstanten 17 und −A sind Terme mit t⁰. Deshalb multipliziere ich beide mit 2 aus der Integraltabelle. Hier wird integriert, nicht abgeleitet.
$$\frac{252}{5}=2A+\frac{2C}{3}$$
!$$A+\frac{C}{3}=\frac{126}{5}\quad\text{(I)}$$
### 7. Zweite Gleichung: j = 1, mit t multiplizieren
@visual least-squares-1
$$\int\limits_{-1}^{1}(8t^4+32t^2-Bt^2-Dt^4)\,dt=0$$
$$8\cdot\frac25+32\cdot\frac23-B\cdot\frac23-D\cdot\frac25=0$$
$$\frac{16}{5}+\frac{64}{3}=\frac{2B}{3}+\frac{2D}{5}$$
!$$\frac{B}{3}+\frac{D}{5}=\frac{184}{15}\quad\text{(II)}$$
### 8. Dritte Gleichung: j = 2, mit t² multiplizieren
@visual least-squares-2
$$\int\limits_{-1}^{1}(t^6+24t^4+17t^2-At^2-Ct^4)\,dt=0$$
$$\frac27+24\cdot\frac25+17\cdot\frac23-A\cdot\frac23-C\cdot\frac25=0$$
$$\frac27+\frac{48}{5}+\frac{34}{3}=\frac{2A}{3}+\frac{2C}{5}$$
!$$\frac{A}{3}+\frac{C}{5}=\frac{1114}{105}\quad\text{(III)}$$
### 9. Vierte Gleichung: j = 3, mit t³ multiplizieren
@visual least-squares-3
$$\int\limits_{-1}^{1}(8t^6+32t^4-Bt^4-Dt^6)\,dt=0$$
$$8\cdot\frac27+32\cdot\frac25-B\cdot\frac25-D\cdot\frac27=0$$
$$\frac{16}{7}+\frac{64}{5}=\frac{2B}{5}+\frac{2D}{7}$$
!$$\frac{B}{5}+\frac{D}{7}=\frac{264}{35}\quad\text{(IV)}$$
### 10. Zwei Gleichungssysteme lösen
Gleichungen I und III enthalten nur A und C. Gleichungen II und IV enthalten nur B und D. Dadurch muss ich nicht ein großes 4×4-System lösen, sondern zwei kleine 2×2-Systeme.
#### A und C bestimmen – Gleichungen I und III
$$A+\frac{C}{3}=\frac{126}{5}$$
$$\frac{A}{3}+\frac{C}{5}=\frac{1114}{105}$$
Ich multipliziere die erste Gleichung mit 15 und die zweite mit 105, damit keine Brüche mehr vorhanden sind.
$$15A+5C=378$$
$$35A+21C=1114$$
Jetzt multipliziere ich die erste Gleichung mit 7 und die zweite mit 3, damit die A-Koeffizienten gleich werden.
$$105A+35C=2646$$
$$105A+63C=3342$$
Zweite minus erste Gleichung:
$$28C=696$$
!$$C=\frac{174}{7}$$
C in die ursprüngliche Gleichung I einsetzen:
$$A=\frac{126}{5}-\frac{174}{21}$$
!$$A=\frac{592}{35}$$
#### B und D bestimmen – Gleichungen II und IV
$$\frac{B}{3}+\frac{D}{5}=\frac{184}{15}$$
$$\frac{B}{5}+\frac{D}{7}=\frac{264}{35}$$
Erste Gleichung mit 15, zweite mit 35 multiplizieren.
$$5B+3D=184$$
$$7B+5D=264$$
Erste Gleichung mit 5, zweite mit 3 multiplizieren.
$$25B+15D=920$$
$$21B+15D=792$$
Erste minus zweite Gleichung:
$$4B=128$$
!$$B=32$$
$$5\cdot32+3D=184$$
!$$D=8$$
### 11. Koeffizienten in Q(t) einsetzen
!$$Q(t)=\frac{592}{35}+32t+\frac{174}{7}t^2+8t^3$$
### 12. Von t zurück zu x wechseln
Am Anfang haben wir t=x−2 gesetzt. Jetzt ersetze ich in Q(t) jedes t durch x−2, damit die Lösung wieder in der ursprünglichen Variablen x steht.
!$$q(x)=\frac{592}{35}+32(x-2)+\frac{174}{7}{(x-2)}^2+8{(x-2)}^3$$
Das ist bereits ein Polynom dritten Grades in x. Ausmultipliziert ergibt es die folgende gleichwertige Darstellung.
$${(x-2)}^2=x^2-4x+4$$
$${(x-2)}^3=x^3-6x^2+12x-8$$
$$32(x-2)=32x-64$$
$$\frac{174}{7}{(x-2)}^2=\frac{174}{7}x^2-\frac{696}{7}x+\frac{696}{7}$$
$$8{(x-2)}^3=8x^3-48x^2+96x-64$$
Gleichartige Potenzen zusammenfassen:
$$x^3:\quad8$$
$$x^2:\quad\frac{174}{7}-48=-\frac{162}{7}$$
$$x:\quad32-\frac{696}{7}+96=\frac{200}{7}$$
$$x^0:\quad\frac{592}{35}+\frac{696}{7}-128=-\frac{408}{35}$$
!$$q(x)=8x^3-\frac{162}{7}x^2+\frac{200}{7}x-\frac{408}{35}$$
### Mein Schema für die Prüfung
Mittelpunkt finden → t einsetzen → P(t) ausmultiplizieren → Q(t) aufstellen → Integraltabelle → R(t)=P(t)−Q(t) → nacheinander mit 1, t, t², t³ multiplizieren → ungerade Potenzen streichen → Tabellenwerte einsetzen → vier Gleichungen → zwei 2×2-Systeme lösen → A, B, C, D einsetzen → zurück zu x wechseln.
### Vorgeschlagene Übungsschwerpunkte – Aufgabe 5
Binomische Potenzen ausmultiplizieren, Exponenten beim Multiplizieren addieren, ungerade Potenzen sicher erkennen, Integrale und Brüche vereinfachen, lineare Gleichungssysteme lösen und die Rücksubstitution durchführen.
@source Grundlage: persönliche handschriftliche Lernnotizen zu Aufgabe 5 und analysis(3).pdf, Seiten 22–27. Rechenweg und Ergebnisse abgeglichen; Erklärung zur höchsten Potenz und zur Integration von Konstanten präzisiert.

## Aufgabe 6 – Fourier-Reihe und Satz von Parseval
### Aufgabenstellung (6 Punkte)
„Man entwickele f(x,c) in einer Fourier-Reihe. Wie sehen die F-Koeffizienten für kleine c aus? Man berechne die Reihe der quadrierten F-Koeffizienten mit dem Satz von Parseval! Man berechne mit der Regel von L'Hospital die F-Koeffizienten für c=0.“
$$0<c\le\pi$$
@visual fourier-original
@formulas
@rule Fourier-Reihe für Periode 2π
$$f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos(nx)+b_n\sin(nx))$$
$$a_0=\frac1{\pi}\int_{-\pi}^{\pi}f(x)\,dx$$
$$a_n=\frac1{\pi}\int_{-\pi}^{\pi}f(x)\cos(nx)\,dx$$
$$b_n=\frac1{\pi}\int_{-\pi}^{\pi}f(x)\sin(nx)\,dx$$
@rule Symmetrie auf einem symmetrischen Intervall
$$f(-x)=f(x)\Rightarrow b_n=0$$
$$f(-x)=-f(x)\Rightarrow a_0=a_n=0$$
Gerade mal gerade und ungerade mal ungerade ergibt gerade. Gerade mal ungerade ergibt ungerade. Das Integral einer ungeraden Funktion über ein symmetrisches Intervall ist null.
@rule Stammfunktion und Auswertung
$$\int\sin(nx)\,dx=-\frac{\cos(nx)}n+C$$
$$[F(x)]_a^b=F(b)-F(a)$$
@rule Taylor-Näherung für kleine Argumente
$$\cos(z)\approx1-\frac{z^2}{2}$$
@rule Satz von Parseval
$$\frac1{\pi}\int_{-\pi}^{\pi}f(x)^2\,dx=\frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2)$$
@rule Regel von L'Hospital (bei 0/0)
$$\lim_{c\to0}\frac{u(c)}{v(c)}=\lim_{c\to0}\frac{u'(c)}{v'(c)}$$
Nur unter den Voraussetzungen der Regel anwenden.
@endformulas
### Was ist eine Fourier-Reihe und warum brauchen wir sie?
Taylor beschreibt eine Funktion durch Potenzen von x. Fourier beschreibt eine periodische Funktion durch eine Summe von Sinus- und Kosinuswellen unterschiedlicher Frequenz. Die Koeffizienten geben an, wie stark die jeweilige Welle zur Funktion beiträgt. a₀/2 ist der Mittelwert, n ist die Nummer der Harmonischen. Anwendungen: Audio, Filter und Signalverarbeitung; eine Gitarrennote besteht aus einem Grundton und Obertönen.
$$f(x)\sim\frac{a_0}{2}+a_1\cos(x)+b_1\sin(x)+a_2\cos(2x)+b_2\sin(2x)+\cdots$$
### 1. Symmetrie erkennen – welche Koeffizienten sind null?
Links von null ist die Funktion −1/c, rechts +1/c. Außerhalb von [−c,c] ist sie null. Sie ist daher ungerade bis auf einzelne Randpunkte, die das Integral nicht verändern. Das Integral von f ist null; f mal cos ist ebenfalls ungerade, weil cos gerade ist.
!$$a_0=0,\qquad a_n=0$$
Wir müssen nur bₙ berechnen. Sinus ist ungerade. Das Produkt f mal sin ist gerade, deshalb sind die beiden Integralhälften gleich.
### 2. bₙ berechnen – Integral in vier Bereiche aufteilen
$$b_n=\frac1{\pi}\int_{-\pi}^{\pi}f(x,c)\sin(nx)\,dx$$
@visual fourier-split
Die äußeren beiden Integrale sind null, weil die Funktion dort null ist. In den beiden mittleren Bereichen ersetzen wir f(x,c) durch ihren jeweiligen Wert.
$$b_n=\frac1{\pi}(\int_{-c}^0-\frac1c\sin(nx)\,dx+\int_0^c\frac1c\sin(nx)\,dx)$$
Die beiden Integrale sind gleich: f und sin wechseln beide das Vorzeichen. Wir nehmen deshalb das rechte Integral zweimal. c ist beim Integrieren nach x eine Konstante.
$$b_n=\frac2{\pi c}\int_0^c\sin(nx)\,dx$$
### 3. Integrieren und Grenzen einsetzen
$$b_n=\frac2{\pi c}[-\frac{\cos(nx)}n]_0^c$$
Warum durch n teilen? Die Ableitung von −cos(nx)/n ist sin(nx), da die innere Ableitung n den Nenner kürzt. Obere Grenze minus untere Grenze einsetzen:
$$b_n=\frac2{\pi c}(-\frac{\cos(nc)}n-(-\frac{\cos(0)}n))$$
$$b_n=\frac2{\pi c}(-\frac{\cos(nc)}n+\frac1n)$$
!$$b_n=\frac{2(1-\cos(nc))}{\pi cn}$$
### 4. Fourier-Reihe aufstellen
Setze a₀ = aₙ = 0 und bₙ in die allgemeine Fourier-Reihe ein. Es bleiben ausschließlich Sinuswellen.
!$$f(x,c)\sim\sum_{n=1}^{\infty}\frac{2(1-\cos(nc))}{\pi cn}\sin(nx)$$
@visual fourier-explorer
An den Sprungstellen konvergiert die Fourier-Reihe gegen den Mittelwert der beiden einseitigen Grenzwerte, nicht zwingend gegen den vorgegebenen Funktionswert.
### 5. Fourier-Koeffizienten für kleine c – Taylor
Die Frage ist, wie sich bₙ verhält, wenn c klein ist (bei festem n). Wir ersetzen den Kosinus durch seine Taylor-Näherung um null.
$$\cos(z)=1-\frac{z^2}{2!}+\frac{z^4}{4!}-\frac{z^6}{6!}+\cdots$$
Warum dürfen wir höhere Potenzen weglassen? Für z = 0,1 ist z²/2 = 0,005, z⁴/24 ≈ 0,000004167 und z⁶/720 ≈ 0,00000000139. Die Terme sind nicht null, aber in der Nähe von null sehr klein. Wir behalten 1 und den quadratischen Term, weil sich die beiden Einsen im Zähler anschließend aufheben.
$$\cos(z)\approx1-\frac{z^2}{2}$$
@visual fourier-taylor
Woher kommt z = nc? z ist nur ein Platzhalter für das Argument des Kosinus. In unserer Formel steht cos(nc), also ersetzen wir jedes z durch nc.
$$z=nc\Rightarrow\cos(nc)\approx1-\frac{(nc)^2}{2}=1-\frac{n^2c^2}{2}$$
$$b_n\approx\frac{2(1-(1-\frac{n^2c^2}{2}))}{\pi cn}$$
$$b_n\approx\frac{2(1-1+\frac{n^2c^2}{2})}{\pi cn}=\frac{n^2c^2}{\pi cn}$$
!$$b_n\approx\frac{nc}{\pi}$$
Wichtig: Die Näherung gilt für nc nahe null, nicht automatisch für alle n bei kleinem c. a₀ und aₙ bleiben null.
### 6. Satz von Parseval – warum brauchen wir ihn?
Wir wollen die Summe der Quadrate aller Fourier-Koeffizienten bestimmen, ohne unendlich viele Summanden einzeln zu berechnen. Parseval verbindet das Integral des Quadrats der Originalfunktion mit der Summe der quadrierten Koeffizienten. Das ist die normierte Signalenergie.
$$\frac1{\pi}\int_{-\pi}^{\pi}f(x)^2\,dx=\frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2)$$
a₀ und aₙ sind null. f(x,c) ist unsere ursprüngliche Funktion; c wurde nicht neu eingeführt, sondern ist der bereits gegebene Parameter.
$$\sum_{n=1}^{\infty}b_n^2=\frac1{\pi}\int_{-\pi}^{\pi}f(x,c)^2\,dx$$
### 7. Originalfunktion quadrieren und Integral aufteilen
@visual fourier-square
Wie bei bₙ teilen wir das Integral nach den vier Intervallen auf. Diesmal quadrieren wir f, statt f mit sin(nx) zu multiplizieren. Die äußeren Intervalle sind null, die beiden inneren ergeben 1/c².
$$\sum_{n=1}^{\infty}b_n^2=\frac1{\pi}(\int_{-c}^0\frac1{c^2}\,dx+\int_0^c\frac1{c^2}\,dx)$$
c ist konstant, also lautet die Stammfunktion x/c².
$$\int_{-c}^0\frac1{c^2}\,dx=[\frac{x}{c^2}]_{-c}^0=\frac0{c^2}-\frac{-c}{c^2}=\frac1c$$
$$\int_0^c\frac1{c^2}\,dx=[\frac{x}{c^2}]_0^c=\frac{c}{c^2}-\frac0{c^2}=\frac1c$$
$$\sum_{n=1}^{\infty}b_n^2=\frac1{\pi}(\frac1c+\frac1c)$$
!$$\sum_{n=1}^{\infty}b_n^2=\frac2{\pi c}$$
### 8. Expliziten Koeffizienten in die Summe einsetzen
$$\sum_{n=1}^{\infty}(\frac{2(1-\cos(nc))}{\pi cn})^2=\frac2{\pi c}$$
$$\frac4{\pi^2c^2}\sum_{n=1}^{\infty}\frac{(1-\cos(nc))^2}{n^2}=\frac2{\pi c}$$
Alles, was nicht von n abhängt, darf vor die Summe. Multipliziere beide Seiten mit π²c²/4, um die Summe freizustellen.
!$$\sum_{n=1}^{\infty}\frac{(1-\cos(nc))^2}{n^2}=\frac{\pi c}{2}$$
### 9. Fourier-Koeffizienten für c = 0 – L'Hospital
Die ursprüngliche Funktion ist für c = 0 nicht definiert. Gemeint ist deshalb der rechtsseitige Grenzwert bei festem n, weil c > 0 gilt. Zuerst die konstanten Faktoren aus dem Grenzwert ziehen.
$$\lim_{c\to0^+}b_n=\frac2{\pi n}\lim_{c\to0^+}\frac{1-\cos(nc)}c$$
Direktes Einsetzen führt zu 0/0. Wir leiten Zähler und Nenner getrennt nach c ab (n ist konstant). Die Kettenregel liefert im Zähler den Faktor n.
$$(1-\cos(nc))'=n\sin(nc),\qquad (c)'=1$$
$$\lim_{c\to0^+}b_n=\frac2{\pi n}\lim_{c\to0^+}\frac{n\sin(nc)}1$$
$$=\frac2{\pi n}\cdot n\sin(0)=0$$
!$$\lim_{c\to0^+}b_n=0$$
Auch a₀ und aₙ bleiben null. Achtung: Jeder feste Koeffizient geht gegen null, aber die Summe ihrer Quadrate geht gegen unendlich (2/(πc)). Grenzwert und unendliche Summe dürfen hier nicht einfach vertauscht werden.
### Mein Schema für die mündliche Prüfung
Symmetrie prüfen → a₀ und aₙ streichen → bₙ durch Aufteilen des Integrals berechnen → Fourier-Reihe aufstellen → cos(nc) mit Taylor nähern → Parseval mit f² auswerten → bₙ² einsetzen → Grenzwert c → 0⁺ mit L'Hospital.
!$$a_0=a_n=0,\qquad b_n=\frac{2(1-\cos(nc))}{\pi cn}$$
!$$b_n\approx\frac{nc}{\pi},\qquad \sum_{n=1}^{\infty}b_n^2=\frac2{\pi c}$$
!$$\lim_{c\to0^+}b_n=0$$
@source Grundlage: analysis(4).pdf, Seiten 29–34, und unsere gemeinsame schrittweise Besprechung. Die zusätzliche komplexe Fourier-Notation aus dem PDF ist für diese reelle Lösung nicht erforderlich.
