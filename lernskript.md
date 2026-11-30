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

### Kurzlösung {#aufgabe-6-kurzloesung}
@quick
#### Teil 1 – Fourier-Koeffizienten und Fourier-Reihe
##### 1. Funktion ablesen
$f(x,c)$ auf $[-\pi,\pi]$, mit $0<c\leq\pi$.
@tiles plain :: $[-\pi,-c]$ :: $0$ | tail :: $(-c,0]$ :: $-1/c$ | keep :: $(0,c]$ :: $+1/c$ | plain :: $(c,\pi]$ :: $0$
##### 2. Integrale ansetzen
@formula \frac1\pi\int_{-\pi}^{\pi} h(x)\,dx
Setze den Integranden $h$ aus der passenden Kachel ein.
@tiles pair-7 :: $a_0$ :: $f$ | pair-7 :: $a_n$ :: $f\cos(nx)$ | pair-5 :: $b_n$ :: $f\sin(nx)$
##### 3. Symmetrie nutzen
@formula h(-x)=-h(x)\ \Rightarrow\ \int_{-L}^{L}h(x)\,dx=0
$f$ ist bis auf Randpunkte ungerade.
@tiles pair-7 :: $f$ und $f\cos(nx)$ :: ungerade → $a_0=a_n=0$ | pair-5 :: $f\sin(nx)$ :: gerade → $b_n$ berechnen
##### 4. Rechtes Integral verdoppeln
@formula h(-x)=h(x)\ \Rightarrow\ \int_{-L}^{L}h(x)\,dx=2\int_0^Lh(x)\,dx
Außen $f=0$. Die mittleren Integrale sind gleich groß.
$$b_n=\frac{\class{pair-5}{2}}{\pi c}\int_0^c\sin(nx)\,dx$$
##### 5. Grenzen einsetzen
@formula \begin{gathered}\int\sin(kx)\,dx=-\frac{\cos(kx)}k+C\quad(k\ne0)\\\bigl[F(x)\bigr]_a^b=F(b)-F(a)\end{gathered}
$$\begin{aligned}b_n&=\frac{2}{\pi c}\Bigl[-\frac{\cos(nx)}{n}\Bigr]_0^c\\&=\frac{2(\class{keep}{1}-\class{tail}{\cos(nc)})}{\pi cn}\end{aligned}$$
##### 6. Sinusreihe aufstellen
@formula f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\bigl(a_n\cos(nx)+b_n\sin(nx)\bigr)
$b_n$ vor $\sin(nx)$ einsetzen.
!$$f(x,c)\sim\sum_{n=1}^{\infty}\frac{2(1-\cos(nc))}{\pi cn}\sin(nx)$$

#### Teil 2 – Koeffizienten für kleine c
##### 1. Kosinus entwickeln
@formula \cos z=\sum_{k=0}^{\infty}\frac{(-1)^k z^{2k}}{(2k)!}
$$\cos(z)\approx 1-\frac{z^2}{2}\qquad(z\approx0)$$
##### 2. Argument einsetzen
$$z=\class{pair-6}{nc}\quad\Rightarrow\quad\cos(nc)\approx1-\frac{(nc)^2}{2}$$
##### 3. In bₙ einsetzen und kürzen
@formula a-(a-b)=b,\qquad\frac{ka}{kb}=\frac{a}{b}\quad(kb\ne0)
$\class{pair-7}{1-1}=0$. Je ein $n$ und $c$ kürzen.
!$$b_n\approx\frac{2\cdot(nc)^2/2}{\pi cn}=\frac{nc}{\pi},\qquad a_0=a_n=0$$

#### Teil 3 – Satz von Parseval
##### 1. Parseval ansetzen
@formula \frac1\pi\int_{-\pi}^{\pi}|f(x)|^2\,dx=\frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2)
$a_0=a_n=0$.
$$\sum_{n=1}^{\infty}b_n^2=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x,c)^2\,dx$$
##### 2. Funktionswerte quadrieren
@formula (-a)^2=(+a)^2=a^2
@tiles tail :: Links :: $(-1/c)^2=1/c^2$ | keep :: Rechts :: $(+1/c)^2=1/c^2$ | plain :: Außen :: $0^2=0$
##### 3. Integral aufteilen
@formula \int_a^b h(x)\,dx=\int_a^d h(x)\,dx+\int_d^b h(x)\,dx
$$\sum_{n=1}^{\infty}b_n^2=\frac{1}{\pi}(J_2+J_3)$$
@tiles tail :: $J_2$ · links :: $\int_{-c}^{0}\frac{1}{c^2}\,dx$ | keep :: $J_3$ · rechts :: $\int_0^c\frac{1}{c^2}\,dx$
##### 4. Beide Integrale einzeln ausrechnen
@formula \int_a^b K\,dx=[Kx]_a^b=K(b-a)\quad (K\ \text{konstant})
Stammfunktion $x/c^2$. Obere Grenze minus untere.
@tiles tail :: $J_2$ · $-c$ bis $0$ :: $\frac{0-(-c)}{c^2}=\frac1c$ | keep :: $J_3$ · $0$ bis $c$ :: $\frac{c-0}{c^2}=\frac1c$
!$$\sum_{n=1}^{\infty}b_n^2=\frac{1}{\pi}\left(\frac1c+\frac1c\right)=\frac{2}{\pi c}$$
##### 5. bₙ einsetzen und die Summe freistellen
@formula \sum_{n=1}^{\infty}K u_n=K\sum_{n=1}^{\infty}u_n\quad(K\ \text{konstant})
$b_n$ quadrieren. Den konstanten Faktor vor die Summe ziehen.
$$\class{pair-5}{\frac{4}{\pi^2c^2}}\sum_{n=1}^{\infty}\frac{(1-\cos(nc))^2}{n^2}=\frac{2}{\pi c}$$
Mit dem Kehrwert $\class{pair-5}{\pi^2c^2/4}$ multiplizieren.
!$$\sum_{n=1}^{\infty}\frac{(1-\cos(nc))^2}{n^2}=\frac{2}{\pi c}\cdot\frac{\pi^2c^2}{4}=\frac{\pi c}{2}$$

#### Teil 4 – Grenzwert mit L’Hospital
##### 1. Auf 0/0 prüfen
@formula \lim_{c\to c_0^+}u(c)=\lim_{c\to c_0^+}v(c)=0\quad\Rightarrow\quad\text{Form }\tfrac00
$n$ bleibt fest. Für $c\to0^+$ gilt:
@tiles pair-7 :: Zähler :: $1-\cos(nc)\to0$ | pair-5 :: Nenner :: $c\to0$
##### 2. Getrennt nach c ableiten
@formula \frac{d}{dc}\cos(kc)=-k\sin(kc),\qquad \frac{d}{dc}c=1
@tiles pair-7 :: Zähler :: $(1-\cos(nc))'=n\sin(nc)$ | pair-5 :: Nenner :: $(c)'=1$
##### 3. Grenzwert ausrechnen
@formula \lim_{c\to c_0^+}\frac{u(c)}{v(c)}\overset{\mathrm{L'Hospital}}{=}\lim_{c\to c_0^+}\frac{u'(c)}{v'(c)}
!$$\lim_{c\to0^+}b_n=\frac{2}{\pi n}\lim_{c\to0^+}n\sin(nc)=0$$
@endquick

@details Ausführliche Erklärung anzeigen
Wir lösen diese vier Fragen nacheinander. Das Ergebnis aus Teil 1 brauchen wir für alle weiteren Teile.
@visual fourier-roadmap
### Zuerst: Was ist überhaupt eine Fourier-Reihe?
Bei Taylor bauen wir eine Funktion aus Potenzen von x. Bei Fourier bauen wir eine periodische Funktion aus einfachen Wellen (Sinus und Kosinus) zusammen. Selbst eine Funktion mit Sprüngen lässt sich so darstellen.
$$f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos(nx)+b_n\sin(nx))$$
Was bedeutet die Summe? Setze n = 1, 2, 3, … ein. Jede Zahl n erzeugt eine Welle mit einer anderen Frequenz.
$$f(x)\sim\frac{a_0}{2}+a_1\cos(x)+b_1\sin(x)$$
$$+a_2\cos(2x)+b_2\sin(2x)+\cdots$$
@visual fourier-waves
a₀/2 ist der Mittelwert, aₙ ist der Faktor vor dem Kosinus und bₙ der Faktor vor dem Sinus. Die Integrale bestimmen, wie viel von jeder Welle in der ursprünglichen Funktion steckt. Beispiel E-Gitarre: Ein Ton besteht aus einer Grundfrequenz und Obertönen. Fourier macht diese Anteile sichtbar.
### Teil 1 von 4 – Fourier-Koeffizienten und Fourier-Reihe
#### 1. Die gegebene Funktion verstehen
Das hier ist die Funktion aus der Klausur. Sie hat vier Abschnitte. x ist die Variable, c ist ein vorgegebener positiver Parameter, der die Breite und Höhe bestimmt.
$$0<c\le\pi$$
@visual fourier-original
Beispiel: Wenn c = 1 ist, hat der linke Abschnitt die Höhe −1 und der rechte +1. Wenn c = 0,5 ist, haben die Abschnitte die Höhen −2 und +2. Beim Integrieren nach x bleibt c konstant.
#### 2. Die drei allgemeinen Formeln
Wir müssen die drei Koeffizienten der Fourier-Reihe bestimmen.
$$a_0=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\,dx$$
$$a_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\cos(nx)\,dx$$
$$b_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\sin(nx)\,dx$$
Woher kommt f(x,c) statt f(x)? f(x) ist nur die allgemeine Schreibweise in der Formel. In unserer Aufgabe heißt die gegebene Funktion f(x,c). Wir setzen sie ein; c ist keine neu eingeführte Variable.
#### 3. Symmetrie prüfen, bevor wir integrieren
@visual fourier-parity
Unsere Funktion ist ungerade bis auf einzelne Randpunkte, die beim Integrieren keine Rolle spielen. Für jeden Punkt rechts von 0 gibt es links den entgegengesetzten Wert.
$$f(-x,c)=-f(x,c)$$
Warum ist a₀ null? Die negative und die positive Fläche sind gleich groß und heben sich auf.
$$a_0=\frac{1}{\pi}(-1+1)=0$$
Warum ist aₙ null? Kosinus ist gerade, unsere Funktion ungerade. Ihr Produkt ist ungerade. Das Integral über [−π,π] ist daher null.
!$$a_0=0,\qquad a_n=0$$
Damit bleiben in der Fourier-Reihe nur noch die Sinuswellen übrig. Wir brauchen nur bₙ.
#### 4. bₙ: Die Integralgrenzen aufteilen
$$b_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x,c)\sin(nx)\,dx$$
Warum teilen wir das Integral auf? f(x,c) hat nicht überall den gleichen Wert. Wir können in jedem der vier Intervalle den passenden Wert einsetzen.
@visual fourier-split
Zuerst schreiben wir wirklich alle vier Integrale hin. Der Faktor 1/π gilt für die gesamte Summe.
$$I_1=\int_{-\pi}^{-c}0\,dx=0$$
$$I_2=\int_{-c}^{0}-\frac{1}{c}\sin(nx)\,dx$$
$$I_3=\int_{0}^{c}\frac{1}{c}\sin(nx)\,dx$$
$$I_4=\int_{c}^{\pi}0\,dx=0$$
$$b_n=\frac{1}{\pi}(I_1+I_2+I_3+I_4)$$
Die erste und die letzte Fläche sind null. Deshalb bleiben genau diese zwei Integrale:
$$b_n=\frac{1}{\pi}(I_2+I_3)$$
@visual fourier-symmetry-product
Warum dürfen wir mit 2 multiplizieren? Links wechseln sowohl f als auch sin ihr Vorzeichen. Minus mal minus ergibt plus. Allgemein ist das Produkt zweier ungerader Funktionen gerade, also sind die Integrale auf beiden Seiten gleich (auch wenn die Welle innerhalb eines Abschnitts ihr Vorzeichen wechselt).
$$I_2=I_3$$
$$b_n=\frac{1}{\pi}\cdot2\int_0^c\frac{1}{c}\sin(nx)\,dx$$
c ist beim Integrieren nach x konstant. Wir ziehen 1/c vor das Integral.
$$b_n=\frac{2}{\pi c}\int_0^c\sin(nx)\,dx$$
#### 5. bₙ: Integrieren und Grenzen einsetzen
Die Stammfunktion von sin(x) ist −cos(x). Bei sin(nx) müssen wir zusätzlich durch n teilen.
$$\int\sin(nx)\,dx=-\frac{\cos(nx)}{n}+C$$
Warum durch n? Zur Kontrolle leiten wir die Stammfunktion ab: Die Kettenregel erzeugt den Faktor n, der sich mit dem Nenner kürzt. So bleibt wieder sin(nx).
$$\frac{n\sin(nx)}{n}=\sin(nx)$$
$$b_n=\frac{2}{\pi c}[-\frac{\cos(nx)}{n}]_0^c$$
Wie immer: obere Grenze minus untere Grenze. Nicht einfach beide Werte addieren!
@visual fourier-bounds
$$b_n=\frac{2}{\pi c}(-\frac{\cos(nc)}{n}-(-\frac{1}{n}))$$
Minus minus wird plus. Beide Brüche haben denselben Nenner n.
$$b_n=\frac{2}{\pi c}(-\frac{\cos(nc)}{n}+\frac{1}{n})$$
$$b_n=\frac{2}{\pi c}\cdot\frac{1-\cos(nc)}{n}$$
!$$b_n=\frac{2(1-\cos(nc))}{\pi cn}$$
#### 6. Die Fourier-Reihe aufstellen
Wir haben jetzt die drei gesuchten Koeffizienten. Setze sie in die allgemeine Formel ein. a₀ und aₙ fallen weg; bₙ steht vor sin(nx).
$$f(x,c)\sim\frac{0}{2}+\sum_{n=1}^{\infty}(0\cos(nx)+b_n\sin(nx))$$
$$f(x,c)\sim\sum_{n=1}^{\infty}b_n\sin(nx)$$
!$$f(x,c)\sim\sum_{n=1}^{\infty}\frac{2(1-\cos(nc))}{\pi cn}\sin(nx)$$
@visual fourier-explorer
Bewege die Regler: Die berechneten Sinuswellen rekonstruieren genau die ursprüngliche Funktion, wenn wir immer mehr Terme verwenden (an Sprungstellen konvergieren sie gegen den Mittelwert der beiden Grenzwerte).
### Teil 2 von 4 – Fourier-Koeffizienten für kleine c
#### 1. Warum verwenden wir Taylor?
Der Professor fragt, wie bₙ aussieht, wenn c sehr klein ist. Wir starten mit dem Ergebnis aus Teil 1.
$$b_n=\frac{2(1-\cos(nc))}{\pi cn}$$
Wir möchten den Kosinus durch einen einfachen algebraischen Ausdruck ersetzen. Die Taylor-Reihe des Kosinus um 0 kennen wir:
$$\cos(z)=1-\frac{z^2}{2!}+\frac{z^4}{4!}-\frac{z^6}{6!}+\cdots$$
Wenn z nahe 0 liegt, werden seine höheren Potenzen sehr schnell klein. Zum Beispiel bei z = 0,1: z² = 0,01, z⁴ = 0,0001, z⁶ = 0,000001. Die Fakultäten im Nenner verkleinern die Terme zusätzlich.
@visual fourier-taylor
Die höheren Terme sind nicht null, aber für kleine z vernachlässigbar. Wir behalten 1 und den quadratischen Term, weil sich später die Einsen im Zähler gegenseitig aufheben.
$$\cos(z)\approx1-\frac{z^2}{2}$$
#### 2. Woher kommt z = nc? Warum setzen wir das ein?
z steht nicht in der Aufgabe. Es ist nur ein Platzhalter für das, was im Kosinus steht. In unserer Formel steht cos(nc). Deshalb ersetzen wir jedes z durch nc.
@visual fourier-substitution
$$\cos(nc)\approx1-\frac{(nc)^2}{2}$$
$$\cos(nc)\approx1-\frac{n^2c^2}{2}$$
#### 3. In bₙ einsetzen und vereinfachen
Wir ersetzen ausschließlich den Kosinus im ursprünglichen bₙ. Die übrigen Teile der Formel bleiben gleich.
$$b_n\approx\frac{2(1-(1-\frac{n^2c^2}{2}))}{\pi cn}$$
Die Klammer steht hinter einem Minus. Dadurch ändern sich beide Vorzeichen:
$$b_n\approx\frac{2(1-1+\frac{n^2c^2}{2})}{\pi cn}$$
1 − 1 ergibt null.
$$b_n\approx\frac{2\cdot\frac{n^2c^2}{2}}{\pi cn}$$
$$b_n\approx\frac{n^2c^2}{\pi cn}$$
@visual fourier-cancel
!$$b_n\approx\frac{nc}{\pi}$$
Das ist eine Näherung, keine exakte Gleichheit. Sie gilt, wenn nc nahe null liegt (insbesondere bei festem n und c gegen 0). a₀ und aₙ bleiben null.
### Teil 3 von 4 – Satz von Parseval
#### 1. Was wollen wir berechnen und warum?
Die Fourier-Koeffizienten geben die Anteile der Wellen an. Parseval verbindet die normierte Energie der ursprünglichen Funktion mit der Summe der quadrierten Fourier-Koeffizienten. Wir können eine komplizierte unendliche Summe ausrechnen, ohne unendlich viele Koeffizienten einzeln zu berechnen.
@visual fourier-parseval-purpose
Die allgemeine Formel lautet:
$$\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)^2\,dx=\frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2)$$
Wir wissen bereits a₀ = aₙ = 0. Deshalb fallen genau diese Terme weg.
$$\frac{a_0^2}{2}=0,\qquad a_n^2=0$$
Es bleibt die Summe der bₙ². In das Integral setzen wir unsere ursprüngliche Funktion f(x,c) ein. c ist der Parameter aus der Aufgabenstellung, nicht etwas Neues.
$$\sum_{n=1}^{\infty}b_n^2=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x,c)^2\,dx$$
#### 2. Warum quadrieren wir die Originalfunktion?
Weil in der Parseval-Formel f² steht, nicht f. Wir gehen wieder zu den vier Abschnitten zurück und quadrieren jeden Funktionswert.
@visual fourier-square
Beide mittleren Abschnitte sind jetzt positiv, denn (−1/c)² = (+1/c)² = 1/c².
#### 3. Woher kommen die zwei Integrale?
Wie bei bₙ teilen wir nach den vier Intervallen auf. Diesmal steht aber f² im Integral, nicht f mal sin(nx).
$$J_1=\int_{-\pi}^{-c}0\,dx=0$$
$$J_2=\int_{-c}^{0}\frac{1}{c^2}\,dx$$
$$J_3=\int_0^c\frac{1}{c^2}\,dx$$
$$J_4=\int_c^\pi0\,dx=0$$
$$\sum_{n=1}^{\infty}b_n^2=\frac{1}{\pi}(J_1+J_2+J_3+J_4)$$
@visual fourier-zero-intervals
$$\sum_{n=1}^{\infty}b_n^2=\frac{1}{\pi}(\int_{-c}^{0}\frac{1}{c^2}\,dx+\int_0^c\frac{1}{c^2}\,dx)$$
#### 4. Beide Integrale einzeln ausrechnen
Wir integrieren nach x. c bleibt konstant, deshalb wird 1/c² einfach mit x multipliziert.
$$\int\frac{1}{c^2}\,dx=\frac{x}{c^2}+C$$
Erste Integralhälfte (−c bis 0): obere Grenze 0 minus untere Grenze −c.
$$J_2=[\frac{x}{c^2}]_{-c}^{0}$$
$$J_2=\frac{0}{c^2}-\frac{-c}{c^2}=\frac{c}{c^2}=\frac{1}{c}$$
Zweite Integralhälfte (0 bis c): obere Grenze c minus untere Grenze 0.
$$J_3=[\frac{x}{c^2}]_0^c$$
$$J_3=\frac{c}{c^2}-\frac{0}{c^2}=\frac{c}{c^2}=\frac{1}{c}$$
Beide Werte wieder in die Summe einsetzen.
$$\sum_{n=1}^{\infty}b_n^2=\frac{1}{\pi}(\frac{1}{c}+\frac{1}{c})$$
!$$\sum_{n=1}^{\infty}b_n^2=\frac{2}{\pi c}$$
Was haben wir erreicht? Wir kennen jetzt die Summe b₁² + b₂² + b₃² + …, ohne einen einzigen dieser Koeffizienten einzeln auszurechnen.
#### 5. Den expliziten Koeffizienten einsetzen (letzter Schritt von Parseval)
Wir kennen bₙ aus Teil 1. Setze dessen Formel an die Stelle von bₙ in der unendlichen Summe. Wichtig: Die ganze Formel wird quadriert.
$$\sum_{n=1}^{\infty}(\frac{2(1-\cos(nc))}{\pi cn})^2=\frac{2}{\pi c}$$
$$\sum_{n=1}^{\infty}\frac{4(1-\cos(nc))^2}{\pi^2c^2n^2}=\frac{2}{\pi c}$$
Alles, was nicht von n abhängt, darf vor die Summe. n² und cos(nc) bleiben in der Summe.
$$\frac{4}{\pi^2c^2}\sum_{n=1}^{\infty}\frac{(1-\cos(nc))^2}{n^2}=\frac{2}{\pi c}$$
Wir wollen die Summe allein haben. Dazu multiplizieren wir beide Seiten mit dem Kehrwert des Vorfaktors, also π²c²/4.
$$\sum_{n=1}^{\infty}\frac{(1-\cos(nc))^2}{n^2}=\frac{2}{\pi c}\cdot\frac{\pi^2c^2}{4}$$
$$=\frac{2\pi^2c^2}{4\pi c}=\frac{\pi c}{2}$$
!$$\sum_{n=1}^{\infty}\frac{(1-\cos(nc))^2}{n^2}=\frac{\pi c}{2}$$
Damit ist Parseval abgeschlossen. Eine unendliche Summe ist zu einem sehr einfachen Ausdruck geworden.
### Teil 4 von 4 – L'Hospital für c = 0
#### 1. Grenzwert bilden und auf 0/0 prüfen
Die ursprüngliche Funktion ist bei c = 0 nicht definiert. Deshalb betrachten wir c → 0 von rechts, bei festem n (n ist eine Konstante).
$$\lim_{c\to0^+}b_n=\lim_{c\to0^+}\frac{2(1-\cos(nc))}{\pi cn}$$
Wir ziehen 2/(πn) vor den Grenzwert, weil diese Zahlen nicht von c abhängen.
$$=\frac{2}{\pi n}\lim_{c\to0^+}\frac{1-\cos(nc)}{c}$$
Direkt c = 0 einsetzen:
$$\frac{1-\cos(n\cdot0)}{0}=\frac{1-1}{0}=\frac{0}{0}$$
Damit können wir L'Hospital anwenden.
#### 2. Zähler und Nenner getrennt ableiten
@visual fourier-hospital
Wir leiten nach c ab, nicht nach n! Im Zähler ist die Ableitung von 1 gleich 0, die von cos(nc) ist −n sin(nc). Das zusätzliche Minus vor cos macht daraus ein Plus.
$$u'(c)=0-(-\sin(nc))\cdot n=n\sin(nc)$$
$$v'(c)=1$$
#### 3. Neue Ableitungen einsetzen und den Grenzwert berechnen
$$\lim_{c\to0^+}b_n=\frac{2}{\pi n}\lim_{c\to0^+}\frac{n\sin(nc)}{1}$$
Jetzt können wir c = 0 einsetzen, denn der Nenner ist nicht mehr null.
$$=\frac{2}{\pi n}\cdot n\sin(n\cdot0)$$
$$=\frac{2}{\pi n}\cdot n\cdot0=0$$
!$$\lim_{c\to0^+}b_n=0$$
Auch a₀ und aₙ bleiben null. Achtung: Jeder feste Koeffizient geht gegen null, aber die Summe aller Quadrate geht gegen unendlich, weil 2/(πc) gegen unendlich geht. Man darf Grenzwert und unendliche Summe hier nicht vertauschen.
### Mein Prüfungsschema – die vier Ergebnisse
1. Symmetrie prüfen, bₙ ausrechnen und Fourier-Reihe aufstellen.
!$$a_0=a_n=0,\qquad b_n=\frac{2(1-\cos(nc))}{\pi cn}$$
!$$f(x,c)\sim\sum_{n=1}^{\infty}b_n\sin(nx)$$
2. Kleine c: Taylor für cos(nc), einsetzen und kürzen.
!$$b_n\approx\frac{nc}{\pi}$$
3. Parseval: Originalfunktion quadrieren, Integral nach Intervallen teilen, ausrechnen und bₙ einsetzen.
!$$\sum_{n=1}^{\infty}b_n^2=\frac{2}{\pi c}$$
!$$\sum_{n=1}^{\infty}\frac{(1-\cos(nc))^2}{n^2}=\frac{\pi c}{2}$$
4. L'Hospital: 0/0 prüfen, Zähler und Nenner nach c ableiten, einsetzen.
!$$\lim_{c\to0^+}b_n=0$$
### Formeln zum Wiederholen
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
@enddetails
@source Grundlage: analysis(4).pdf, Seiten 29–36, und unsere gemeinsame schrittweise Besprechung. Die komplexe Fourier-Notation aus dem PDF ist für diese reelle Lösung nicht erforderlich.

## Aufgabe 7 – Differentialgleichungen und Faltung
### Aufgabenstellung (6 Punkte)
„Man löse durch Faltung folgendes AWP zweiter Ordnung.“
$$y''+y=t,\qquad y(0)=0,\qquad y'(0)=0$$
### Kurzlösung – Rechenweg für die Prüfung
@quick
#### 1. Homogene Differentialgleichung und Hilfsfunktion
##### Charakteristisches Polynom
@tiles pair-5 :: $ay''$ :: $a\lambda^2$ | pair-6 :: $by'$ :: $b\lambda$ | tail :: $cy$ :: $c\lambda^0=c$
Konstante Faktoren bleiben. Bei $y$ ist der Faktor $1$, bei einem fehlenden Term $0$.
@formula ay''+by'+cy=0\ \Rightarrow\ a\lambda^2+b\lambda+c=0
Die Störfunktion ($7$, $t$ usw.) nach rechts bringen und für das Polynom durch $0$ ersetzen.
$$2y''-3y'+4y=7\ \Rightarrow\ 2\lambda^2-3\lambda+4=0$$
Hier gilt $g''+g=0$. Ohne $g'$ bleibt $\lambda^2+1=0$.
!$$\lambda_1=i,\qquad\lambda_2=-i$$
##### Lösungsformel nach Nullstellen
@tiles pair-5 :: Zwei verschiedene reelle Wurzeln $(\lambda_1\ne\lambda_2)$ :: $\begin{gathered}g(t)=Ae^{\lambda_1 t}+Be^{\lambda_2 t}\\ \lambda_1=2,\ \lambda_2=-3\ \Rightarrow\ Ae^{2t}+Be^{-3t}\end{gathered}$
@tiles pair-6 :: Doppelte reelle Wurzel $(\lambda_1=\lambda_2=\lambda)$ :: $\begin{gathered}g(t)=(A+Bt)e^{\lambda t}\\ \lambda_1=\lambda_2=2\ \Rightarrow\ (A+Bt)e^{2t}\end{gathered}$
@tiles keep :: Komplexes Paar $\class{pair-5}{\alpha}\pm\class{pair-6}{\beta}i$ :: $\begin{gathered}g(t)=e^{\class{pair-5}{\alpha}t}\bigl(A\cos(\class{pair-6}{\beta}t)+B\sin(\class{pair-6}{\beta}t)\bigr)\\ 2\pm3i:\quad \class{pair-5}{\alpha=2},\ \class{pair-6}{\beta=3}\\ e^{\class{pair-5}{2}t}\bigl(A\cos(\class{pair-6}{3}t)+B\sin(\class{pair-6}{3}t)\bigr)\end{gathered}$
$\alpha$ ist der Realteil, $\beta$ die Zahl vor $i$.
$$\begin{gathered}\text{Hier: }\lambda=\pm i\ \Rightarrow\ \alpha=0,\ \beta=1\\g(t)=\underbrace{e^{0t}}_{1}\bigl(A\cos(t)+B\sin(t)\bigr)\end{gathered}$$
##### Startwerte der Hilfsfunktion
@formula a\,y''+b\,y'+c\,y=f(t)\ \Rightarrow\ g(0)=0,\quad a\,g'(0)=1
@tiles pair-5 :: $y''+4y=t$ :: $a=1\ \Rightarrow\ g'(0)=1$ | pair-6 :: $2y''+8y=t$ :: $a=2\ \Rightarrow\ g'(0)=\frac12$
$g(0)=0$ in beiden Fällen. Nach dem Teilen der gesamten DGL durch $a$ gilt $g'(0)=1$.
##### Hilfsbedingungen einsetzen
@formula g(0)=0,\qquad g'(0)=1
$$g(0)=A=0$$
$$g'(t)=-A\sin(t)+B\cos(t)$$
$$g'(0)=B=1$$
!$$g(t)=\sin(t)$$
#### 2. Faltung aufstellen
##### Störfunktion und Hilfsfunktion
@formula y(t)=\int_0^t f(\tau)g(t-\tau)\,d\tau
@tiles pair-5 :: Störfunktion :: $f(\tau)=\tau$ | pair-6 :: Hilfsfunktion :: $g(t-\tau)=\sin(t-\tau)$
!$$y(t)=\int_0^t\tau\sin(t-\tau)\,d\tau$$
#### 3. Substitution
##### Variable und Grenzen ändern
$$u=t-\tau,\quad \tau=t-u,\quad d\tau=-du$$
@tiles pair-5 :: Untere Grenze :: $\tau=0\Rightarrow u=t$ | pair-6 :: Obere Grenze :: $\tau=t\Rightarrow u=0$
$$y(t)=-\int_t^0(t-u)\sin(u)\,du$$
$$y(t)=\int_0^t(t-u)\sin(u)\,du$$
!$$y(t)=t\int_0^t\sin(u)\,du-\int_0^tu\sin(u)\,du$$
#### 4. Beide Integrale berechnen
##### Erstes Integral
@formula \int\sin(u)\,du=-\cos(u)+C
$$I_1=t[-\cos(u)]_0^t$$
!$$I_1=t-t\cos(t)$$
##### Zweites Integral – partielle Integration
@formula \int uv\,dx=u\cdot\int v\,dx-\int\left(u'\cdot\int v\,dx\right)dx
$$I_2=\int_0^t x\sin(x)\,dx$$
@tiles pair-5 :: $u$ ableiten :: $u(x)=x,\quad u'(x)=1$ | pair-6 :: $v$ integrieren :: $v(x)=\sin(x),\quad \int v\,dx=-\cos(x)$
$$I_2=[-x\cos(x)+\sin(x)]_0^t$$
!$$I_2=-t\cos(t)+\sin(t)$$
#### 5. Ergebnis und Probe
##### Zusammenfassen
$$y(t)=I_1-I_2$$
$$y(t)=t-t\cos(t)+t\cos(t)-\sin(t)$$
!$$y(t)=t-\sin(t)$$
##### Probe
$$y'(t)=1-\cos(t),\quad y''(t)=\sin(t)$$
$$y''+y=t,\quad y(0)=0,\quad y'(0)=0$$
@endquick
@details Ausführliche Erklärung anzeigen – vom Polynom bis zur Faltung
### Was suchen wir eigentlich?
Bei einer normalen Gleichung suchen wir eine Zahl. Bei einer Differentialgleichung suchen wir eine ganze Funktion y(t). Sie muss alle drei Bedingungen der Aufgabenstellung erfüllen.
@visual dgl-task
Die Aufgabe verlangt ausdrücklich die Lösung durch Faltung. Wir berechnen zuerst eine Hilfsfunktion g und verwenden sie anschließend, um die eigentliche Lösung y zu finden.
@visual dgl-roadmap
### Teil 1 – Die Hilfsfunktion g(t) bestimmen
#### 1. Homogene Differentialgleichung aufstellen
$$y''+y=t$$
Die rechte Seite ist die Störfunktion f(t) = t. Weil sie nicht identisch null ist, heißt die Differentialgleichung inhomogen. Für die Faltung setzen wir die rechte Seite auf null und schreiben g statt y.
@visual dgl-homogeneous
!$$g''+g=0$$
#### 2. Charakteristisches Polynom aufstellen
Wir suchen zunächst eine Lösung der Form g(t) = e hoch λt. Warum? Beim Ableiten einer Exponentialfunktion erhalten wir wieder dieselbe Funktion, nur mit einem zusätzlichen Faktor λ.
$$g(t)=e^{\lambda t}$$
$$g'(t)=\lambda e^{\lambda t}$$
$$g''(t)=\lambda^2e^{\lambda t}$$
Setzen wir g und g'' in die homogene Gleichung ein, ergibt sich:
$$\lambda^2e^{\lambda t}+e^{\lambda t}=0$$
$$e^{\lambda t}(\lambda^2+1)=0$$
Die Exponentialfunktion ist niemals null. Wir können durch sie teilen. Deshalb ersetzen wir bei dieser Methode g'' durch λ², g' durch λ und g durch 1.
@visual dgl-polynomial
!$$\lambda^2+1=0$$
Das ist das charakteristische Polynom. Seine Nullstellen nennt man hier charakteristische Wurzeln bzw. Eigenwerte.
#### 3. Eigenwerte berechnen – warum komplex?
$$\lambda^2=-1$$
Keine reelle Zahl ergibt beim Quadrieren −1: 1² = 1 und (−1)² = 1. Deshalb benötigen wir die imaginäre Einheit i.
$$i^2=-1$$
$$\lambda=\pm\sqrt{-1}$$
!$$\lambda_1=i,\quad \lambda_2=-i$$
@visual dgl-roots
Allgemeine Regel: Eine negative Zahl unter der Quadratwurzel führt zu einer imaginären Komponente. Zum Beispiel ergeben die Wurzeln von −4 die Zahlen +2i und −2i.
#### 4. Die passende Lösungsformel auswählen
Für eine normierte homogene lineare DGL zweiter Ordnung mit konstanten reellen Koeffizienten gibt es drei Fälle. Wir wählen die Formel anhand der Nullstellen, nicht anhand der Störfunktion.
@visual dgl-cases
Beispiel 1: Zwei verschiedene reelle Nullstellen.
$$g''-5g'+6g=0$$
$$\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)=0$$
$$\lambda_1=2,\quad \lambda_2=3$$
!$$g(t)=Ae^{2t}+Be^{3t}$$
Beispiel 2: Eine doppelte reelle Nullstelle.
$$g''-4g'+4g=0$$
$$\lambda^2-4\lambda+4=(\lambda-2)^2=0$$
$$\lambda_1=\lambda_2=2$$
!$$g(t)=(A+Bt)e^{2t}$$
Warum das zusätzliche t? Ohne t würden beide Terme dieselbe Funktion e hoch 2t enthalten. Wir brauchen zwei linear unabhängige Lösungen, damit wir zwei Anfangsbedingungen erfüllen können.
Beispiel 3: Unsere Aufgabe mit komplexen Nullstellen. Wir schreiben die beiden Wurzeln in der Form α ± βi.
$$\lambda_{1,2}=\alpha\pm\beta i$$
$$\lambda_{1,2}=0\pm1i$$
@visual dgl-complex
$$g(t)=e^{0t}(A\cos(1t)+B\sin(1t))$$
e hoch 0 ist 1. Deshalb fällt der Exponentialfaktor weg.
!$$g(t)=A\cos(t)+B\sin(t)$$
#### 5. Woher kommen g(0) = 0 und g'(0) = 1?
Die beiden Werte stehen nicht in der Aufgabenstellung. Sie gehören zur Methode der Faltung, wenn der Koeffizient vor y'' gleich 1 ist. Wir dürfen sie nicht mit den ursprünglichen Anfangsbedingungen für y verwechseln.
@visual dgl-conditions
Für die Prüfung reicht es, diese Hilfsbedingungen zu kennen. Der Grund: Beim zweimaligen Ableiten der Faltung entsteht ein Randterm f(t) mal g'(0). Damit dieser genau f(t) ergibt, brauchen wir g'(0) = 1. g(0) = 0 verhindert einen zusätzlichen Randterm in der ersten Ableitung.
Zur Vertiefung: Für unsere Gleichung ergibt die Leibniz-Regel mit g(0) = 0:
$$y'(t)=\int_0^t f(\tau)g'(t-\tau)\,d\tau$$
$$y''(t)=f(t)g'(0)+\int_0^t f(\tau)g''(t-\tau)\,d\tau$$
Da g'' = −g und g'(0) = 1, folgt:
$$y''(t)=f(t)-y(t)$$
$$y''(t)+y(t)=f(t)$$
Genau die ursprüngliche DGL! Die Integrale von 0 bis 0 verschwinden außerdem, sodass y(0) = y'(0) = 0 gilt. Bei nichtverschwindenden Anfangswerten für y benötigt man zusätzlich eine homogene Lösung.
#### 6. A bestimmen
$$g(t)=A\cos(t)+B\sin(t)$$
Wir setzen t = 0 ein, weil die erste Hilfsbedingung g(0) = 0 lautet.
$$g(0)=A\cos(0)+B\sin(0)$$
$$g(0)=A\cdot1+B\cdot0=A$$
!$$A=0$$
#### 7. B bestimmen
Die zweite Hilfsbedingung lautet g'(0) = 1. Wir müssen also zuerst g ableiten und erst dann t = 0 einsetzen.
$$g'(t)=-A\sin(t)+B\cos(t)$$
$$g'(0)=-A\cdot0+B\cdot1=B$$
!$$B=1$$
Setze A = 0 und B = 1 in die ursprüngliche allgemeine Lösung ein.
$$g(t)=0\cdot\cos(t)+1\cdot\sin(t)$$
!$$g(t)=\sin(t)$$
Jetzt haben wir die Hilfsfunktion, aber noch nicht die gesuchte Funktion y(t).
### Teil 2 – Faltung aufstellen
#### 1. Die allgemeine Formel
Für unser Anfangswertproblem mit y(0) = y'(0) = 0 lautet die Faltung:
$$y(t)=\int_0^t f(\tau)g(t-\tau)\,d\tau$$
Die beiden Funktionen sind f(t) = t (gegeben) und g(t) = sin(t) (gerade berechnet).
@visual dgl-functions
#### 2. Woher kommt τ und warum t − τ?
τ (Tau) ist einfach die Integrationsvariable. Wir verwenden einen anderen Buchstaben, weil t schon die obere Integrationsgrenze ist. Während wir integrieren, ist t fest. τ läuft von 0 bis t. t − τ ist der zeitliche Abstand zwischen dem Zeitpunkt τ der Störung und dem Zeitpunkt t, an dem wir die Antwort betrachten.
@visual dgl-tau
#### 3. Beide Funktionen einsetzen
In f(t) ersetzen wir t durch τ. In g(t) ersetzen wir das Argument t durch t − τ.
$$f(\tau)=\tau$$
$$g(t-\tau)=\sin(t-\tau)$$
!$$y(t)=\int_0^t\tau\sin(t-\tau)\,d\tau$$
Die DGL ist damit zu einem Integrationsproblem geworden.
### Teil 3 – Substitution
#### 1. Warum substituieren wir?
Der Ausdruck t − τ im Sinus macht die Integration unübersichtlich. Wir ersetzen ihn durch u, damit im Sinus nur noch u steht.
$$u=t-\tau$$
Wir müssen aber auch τ selbst ersetzen. Dazu stellen wir die Gleichung nach τ um.
$$\tau=t-u$$
#### 2. Differential ändern
Wir leiten u nach τ ab. t ist dabei konstant, also ist seine Ableitung null.
$$\frac{du}{d\tau}=0-1=-1$$
$$du=-d\tau$$
!$$d\tau=-du$$
#### 3. Integrationsgrenzen ändern
Wenn wir die Integrationsvariable von τ zu u ändern, müssen wir auch die beiden Grenzen umrechnen. Setze die alte Grenze in u = t − τ ein.
@visual dgl-limits
$$\tau=0\Rightarrow u=t-0=t$$
$$\tau=t\Rightarrow u=t-t=0$$
#### 4. Alles in die neue Variable umwandeln
@visual dgl-substitution
$$y(t)=\int_t^0(t-u)\sin(u)(-du)$$
$$y(t)=-\int_t^0(t-u)\sin(u)\,du$$
Ein Minus vor dem Integral kann durch Vertauschen der Integrationsgrenzen entfernt werden. Allgemein:
$$-\int_b^a h(u)\,du=\int_a^b h(u)\,du$$
!$$y(t)=\int_0^t(t-u)\sin(u)\,du$$
#### 5. Zwei einfache Integrale daraus machen
Klammer ausmultiplizieren:
$$(t-u)\sin(u)=t\sin(u)-u\sin(u)$$
$$y(t)=\int_0^t t\sin(u)\,du-\int_0^t u\sin(u)\,du$$
t ist beim Integrieren nach u konstant. Ziehe t vor das erste Integral.
$$I_1=t\int_0^t\sin(u)\,du$$
$$I_2=\int_0^t u\sin(u)\,du$$
!$$y(t)=I_1-I_2$$
### Teil 4 – Beide Integrale einzeln berechnen
#### 1. Erstes Integral I₁
Die Stammfunktion von sin(u) ist −cos(u).
$$I_1=t[-\cos(u)]_0^t$$
Setze zuerst die obere Grenze t ein und ziehe dann den Wert an der unteren Grenze 0 ab.
$$I_1=t(-\cos(t)-(-\cos(0)))$$
$$I_1=t(-\cos(t)+1)$$
!$$I_1=t-t\cos(t)$$
#### 2. Zweites Integral I₂ – partielle Integration
Wir nennen die Integrationsvariable hier $x$. So bleibt $u$ der Name des ersten Faktors in der Formel.
$$I_2=\int_0^t x\sin(x)\,dx$$
$$\int uv\,dx=u\cdot\int v\,dx-\int\left(u'\cdot\int v\,dx\right)dx$$
@visual dgl-parts
Wähle $u(x)=x$, also $u'(x)=1$. Wähle $v(x)=\sin(x)$ und integriere: $\int v\,dx=-\cos(x)$. Verwende eine Stammfunktion ohne zusätzliche Integrationskonstante.
Wir berechnen zunächst die Stammfunktion ohne Grenzen.
$$\int x\sin(x)\,dx=x(-\cos(x))-\int 1\cdot(-\cos(x))\,dx$$
$$=-x\cos(x)+\int\cos(x)\,dx$$
$$=-x\cos(x)+\sin(x)+C$$
Jetzt obere Grenze minus untere Grenze.
$$I_2=[-x\cos(x)+\sin(x)]_0^t$$
$$I_2=(-t\cos(t)+\sin(t))-(-0\cos(0)+\sin(0))$$
!$$I_2=-t\cos(t)+\sin(t)$$
### Teil 5 – Ergebnis und Probe
#### 1. Ergebnisse zusammenführen
Wir hatten y(t) = I₁ − I₂. Setze beide Ergebnisse ein.
$$y(t)=(t-t\cos(t))-(-t\cos(t)+\sin(t))$$
Minus vor der zweiten Klammer ändert beide Vorzeichen.
$$y(t)=t-t\cos(t)+t\cos(t)-\sin(t)$$
@visual dgl-cancel
!$$y(t)=t-\sin(t)$$
#### 2. Probe: Erfüllt die Lösung wirklich alle drei Bedingungen?
Leite y zweimal ab.
$$y'(t)=1-\cos(t)$$
$$y''(t)=\sin(t)$$
Setze y und y'' in die ursprüngliche Gleichung ein.
$$y''+y=\sin(t)+t-\sin(t)=t$$
Prüfe beide Anfangsbedingungen:
$$y(0)=0-\sin(0)=0$$
$$y'(0)=1-\cos(0)=0$$
@visual dgl-check
Alle drei Bedingungen sind erfüllt. Die Aufgabe ist vollständig gelöst.
### Prüfungsschema
Homogene DGL → charakteristisches Polynom → Eigenwerte → passende Lösungsformel → g(0) = 0 und g'(0) = 1 → Faltung → Substitution mit neuen Grenzen → partielle Integration → Probe.
@formulas
@subgroup Core Formulas für Aufgabe 7
@rule Zwei verschiedene reelle Nullstellen
$$g(t)=Ae^{\lambda_1t}+Be^{\lambda_2t}$$
@rule Doppelte reelle Nullstelle
$$g(t)=(A+Bt)e^{\lambda t}$$
@rule Komplexe Nullstellen
$$\lambda_{1,2}=\alpha\pm\beta i$$
$$g(t)=e^{\alpha t}(A\cos(\beta t)+B\sin(\beta t))$$
@rule Integral der Exponentialfunktion
$$\int e^{ax}\,dx=\frac{e^{ax}}{a}+C\quad(a\ne0)$$
@rule Ableitung der Exponentialfunktion
$$(e^{ax})'=ae^{ax}$$
@rule Produktregel
$$(uv)'=u'v+uv'$$
@subgroup Weitere Formeln
@rule Charakteristisches Polynom (normierte DGL zweiter Ordnung)
$$g''+pg'+qg=0\Rightarrow\lambda^2+p\lambda+q=0$$
@rule Hilfsbedingungen und Faltung
$$g(0)=0,\qquad g'(0)=1$$
$$y(t)=\int_0^t f(\tau)g(t-\tau)\,d\tau$$
Für normierte lineare DGL zweiter Ordnung mit konstanten Koeffizienten und homogenen Anfangsbedingungen; g löst die homogene DGL.
@rule Substitution und vertauschte Grenzen
$$-\int_b^a h(u)\,du=\int_a^b h(u)\,du$$
@rule Partielle Integration
$$\int uv\,dx=u\cdot\int v\,dx-\int\left(u'\cdot\int v\,dx\right)dx$$
@rule Stammfunktionen
$$\int a\sin(bu)\,du=-\frac{a}{b}\cos(bu)+C\quad(b\ne0)$$
$$\int\sin(u)\,du=-\cos(u)+C$$
$$\int\cos(u)\,du=\sin(u)+C$$
$$[F(u)]_a^b=F(b)-F(a)$$
@endformulas
@enddetails
@source Grundlage: analysis(4).pdf, Seiten 37–41, und unsere gemeinsame Besprechung. Die Herleitung der Hilfsbedingungen mit der Leibniz-Regel und die zusätzlichen Nullstellen-Beispiele ergänzen den Rechenweg.
