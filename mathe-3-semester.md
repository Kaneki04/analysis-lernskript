# Mathe 3. Semester
@subtitle Statistik und Optimierung · Schriftliche Klausur
Die Basisklausur PI24 umfasst sieben Aufgaben mit insgesamt 45 Punkten. Versuche jeweils zuerst den Ansatz selbst. Vergleiche danach deinen Rechenweg und probiere die passende Variante.
@contents

## Aufgabe 1 – Stetige Dichte und Verteilungsfunktion
### Aufgabenstellung · 8 Punkte
Auf dem Intervall $[1,2]$ ist $f_a(x)=(1+a)x+(2+a)x^2$. Außerhalb dieses Intervalls ist $f_a(x)=0$. Bestimme $a$ so, dass eine Wahrscheinlichkeitsdichte entsteht. Berechne danach $E[X]$, $\operatorname{Var}(X)$, die Verteilungsfunktion $F$ und $P(1{,}2<X<2)$.
@formulas
@rule Dichte prüfen
$$f(x)\ge 0,\qquad \int_{-\infty}^{\infty} f(x)\,dx=1$$
@rule Momente und Wahrscheinlichkeit berechnen
$$E[X]=\int_{\mathbb R} x f(x)\,dx,\qquad E[X^2]=\int_{\mathbb R} x^2 f(x)\,dx$$
$$\operatorname{Var}(X)=E[X^2]-E[X]^2,\qquad F(x)=\int_{-\infty}^{x} f(t)\,dt$$
$$P(u<X<v)=F(v)-F(u)\quad\text{bei einer stetigen Verteilung}$$
@endformulas
### 1. Den Parameter aus der Gesamtfläche bestimmen
Die Fläche unter einer Dichte steht für die gesamte Wahrscheinlichkeit. Sie muss 1 sein. Außerhalb von $[1,2]$ ist die Fläche null. Beim Integrieren nach $x$ bleibt $a$ konstant.
$$\begin{aligned}\int_1^2 f_a(x)\,dx &=\left[(1+a)\frac{x^2}{2}+(2+a)\frac{x^3}{3}\right]_1^2\\ &=(1+a)\frac{3}{2}+(2+a)\frac{7}{3}\\ &=\frac{37+23a}{6}.\end{aligned}$$
$$\frac{37+23a}{6}=1 \quad\Longrightarrow\quad 23a=-31$$
!$$a=-\frac{31}{23},\qquad f(x)=\frac{x(15x-8)}{23}\quad\text{für }1\le x\le2$$
Auf $[1,2]$ ist $x$ positiv und $15x-8$ mindestens 7. Damit ist auch die Bedingung $f(x)\ge0$ erfüllt.
### 2. Erwartungswert und Varianz ausrechnen
Für den Erwartungswert kommt ein Faktor $x$ vor die Dichte. Für das zweite Moment kommt ein Faktor $x^2$ davor. Darum steigt jede Potenz im Zähler beim ersten Integral um eins und beim zweiten um zwei.
$$E[X]=\frac1{23}\left[\frac{15x^4}{4}-\frac{8x^3}{3}\right]_1^2=\frac{451}{276}$$
$$E[X^2]=\frac1{23}\left[3x^5-2x^4\right]_1^2=\frac{63}{23}$$
!$$E[X]\approx1{,}6341,\qquad \operatorname{Var}(X)=\frac{63}{23}-\left(\frac{451}{276}\right)^2=\frac{5255}{76176}\approx0{,}0690$$
### 3. Die bis x angesammelte Fläche berechnen
Links von 1 hat die Fläche noch nicht angefangen. Zwischen 1 und 2 integrieren wir von 1 bis zur variablen Grenze $x$. Rechts von 2 ist die gesamte Fläche erreicht.
$$\int_1^x \frac{15t^2-8t}{23}\,dt=\left[\frac{5t^3-4t^2}{23}\right]_1^x=\frac{5x^3-4x^2-1}{23}$$
!$$F(x)=\begin{cases}0 & x<1\\[2pt](5x^3-4x^2-1)/23 & 1\le x\le2\\[2pt]1 & x>2.\end{cases}$$
### 4. Die Fläche zwischen 1,2 und 2 ablesen
Von der gesamten Fläche $F(2)=1$ ziehen wir den Anteil bis $1{,}2$ ab. Mit $x=6/5$ ergibt sich $F(6/5)=47/575$.
!$$P(1{,}2<X<2)=1-\frac{47}{575}=\frac{528}{575}\approx91{,}83\,\%$$
@source Vorlage · PI24, reguläre Klausur, Aufgabe 1.

## Aufgabe 2 – Defekte Teile und hypergeometrische Verteilung
### Aufgabenstellung · 6 Punkte
Eine Lieferung besteht aus 100 technischen Einheiten. Daraus werden 10 ohne Zurücklegen gezogen. Bei welcher Anzahl mangelhafter Einheiten in der Lieferung liegt die Wahrscheinlichkeit für genau drei mangelhafte Einheiten in der Stichprobe bei ungefähr 20 Prozent?
@formulas
@rule Ohne Zurücklegen zählen
$$P(X=k)=\frac{\binom{M}{k}\binom{N-M}{n-k}}{\binom{N}{n}}$$
$N$ ist der Gesamtbestand, $M$ die Anzahl der mangelhaften Teile, $n$ der Stichprobenumfang und $k$ die Anzahl der mangelhaften Teile in der Stichprobe.
@endformulas
### 1. Drei mangelhafte und sieben gute Teile auswählen
Wir wählen drei aus den $M$ mangelhaften Teilen und sieben aus den $100-M$ guten Teilen. Jede Auswahl der ersten Gruppe lässt sich mit jeder Auswahl der zweiten kombinieren. Deshalb werden die beiden Binomialkoeffizienten multipliziert. Der Nenner zählt alle Stichproben der Größe 10.
$$p(M)=P(X=3)=\frac{\binom{M}{3}\binom{100-M}{7}}{\binom{100}{10}}$$
### 2. Die ganzzahligen Treffer um 20 Prozent suchen
Bei wenigen mangelhaften Teilen sind genau drei Treffer selten. Bei sehr vielen mangelhaften Teilen zieht man meistens mehr als drei. Dazwischen steigt $p(M)$ bis $M=30$ und fällt dann wieder. Deshalb gibt es zwei Übergänge durch 20 Prozent.
Diesen Verlauf kannst du mit einer Wertetabelle erkennen. Rechnerisch gilt für $3\le M\le92$, dass $p(M+1)/p(M)=\frac{M+1}{M-2}\frac{93-M}{100-M}$. Dieser Quotient ist genau dann größer als 1, wenn $293-10M>0$.
@table Werte nahe 20 Prozent
Mangelhafte Teile $M$ | $p(M)$
19 | 19,46 %
20 | 20,92 %
41 | 21,01 %
42 | 19,94 %
@endtable
### 3. Das Ergebnis zur Formulierung passend angeben
Die beiden Grenzwerte für eine Garantie von mindestens 20 Prozent sind 20 und 41. Alle ganzen Werte dazwischen erfüllen sie ebenfalls. Falls nur nach der kleinsten Abweichung von 20 Prozent gefragt wird, liegt $M=42$ am nächsten. Am unteren Übergang liegt $M=19$ näher an 20 Prozent als $M=20$.
!$$P(X=3)\ge20\,\%\quad\Longleftrightarrow\quad M\in\{20,21,\ldots,41\}$$
@source Vorlage · PI24, reguläre Klausur, Aufgabe 2. Die Musterlösung nennt die beiden Grenzen 20 und 41.

## Aufgabe 3 – Zentraler Grenzwertsatz bei Bearbeitungszeiten
### Aufgabenstellung · 4 Punkte
Ein Werkstück durchläuft vier unabhängige Arbeitsschritte. Jeder dauert exponentialverteilt mit Rate $\lambda=0{,}5$. Schätze mit dem zentralen Grenzwertsatz die Wahrscheinlichkeit, dass die Summe der Bearbeitungszeiten zwischen 6 und 10 liegt.
@formulas
@rule Vom Einzelschritt zur Summe
$$E[T_i]=\frac{1}{\lambda},\qquad \operatorname{Var}(T_i)=\frac{1}{\lambda^2}\quad\text{für }T_i\sim\operatorname{Exp}(\lambda)$$
$$\mu_S=n\mu,\qquad \sigma_S^2=n\sigma^2,\qquad \sigma_S=\sqrt{n\sigma^2}$$
Die Varianzen addieren sich bei unabhängigen Schritten. Die Standardabweichung ist die Wurzel aus der Summe der Varianzen.
@rule Auf die Standardnormalverteilung umrechnen
$$P(u<S<v)\approx\Phi\!\left(\frac{v-\mu_S}{\sigma_S}\right)-\Phi\!\left(\frac{u-\mu_S}{\sigma_S}\right)$$
@endformulas
### 1. Mittelwert und Streuung der gesamten Zeit bestimmen
Für einen Schritt ist $1/0{,}5=2$ die mittlere Dauer und $1/(0{,}5)^2=4$ die Varianz. Für die vier Schritte zusammen ist die mittlere Dauer also 8.
$$\mu_S=4\cdot2=8,\qquad \sigma_S^2=4\cdot4=16,\qquad \sigma_S=4$$
### 2. Beide Grenzen standardisieren
Die 6 liegt eine halbe Standardabweichung unter dem Mittelwert 8. Die 10 liegt eine halbe Standardabweichung darüber. $\Phi(z)$ ist jeweils die Fläche links von $z$. Die Differenz ist genau die Fläche zwischen den Grenzen der Normalapproximation.
$$z_{\mathrm{unten}}=\frac{6-8}{4}=-0{,}5,\qquad z_{\mathrm{oben}}=\frac{10-8}{4}=0{,}5$$
!$$P(6<S<10)\approx\Phi(0{,}5)-\Phi(-0{,}5)\approx0{,}3829=38{,}29\,\%$$
@source Vorlage · PI24, reguläre Klausur, Aufgabe 3. Die Musterlösung rundet beide Tabellenwerte vor dem Abziehen zu 0,691 und 0,309 und erhält 38,2 Prozent.

## Aufgabe 4 – Zwei Wertpapiere mit minimaler Varianz
### Aufgabenstellung · 6 Punkte
Die Tabelle zeigt fünf mögliche Szenarien für die Wertpapiere $X$ und $Y$. Finde die Gewichte $a,b$ mit $a+b=1$, für die $Z=aX+bY$ die kleinste Varianz hat. Berechne auch diese Varianz.
@table Gemeinsame Verteilung
Szenario | 1 | 2 | 3 | 4 | 5
$X$ | 1 | 2 | 3 | 2 | 1
$Y$ | 5 | 4 | 3 | 2 | 3
Wahrscheinlichkeit | 0,2 | 0,2 | 0,2 | 0,2 | 0,2
@endtable
@formulas
@rule Erwartungswerte aus der Tabelle
$$E[X]=\sum_i p_i x_i,\qquad E[X^2]=\sum_i p_i x_i^2,\qquad E[XY]=\sum_i p_i x_i y_i$$
$$\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]$$
@rule Varianz der Mischung
$$\operatorname{Var}(aX+bY)=a^2\operatorname{Var}(X)+2ab\operatorname{Cov}(X,Y)+b^2\operatorname{Var}(Y)$$
@endformulas
### 1. Die fünf Szenarien auswerten
Für $E[XY]$ multiplizierst du $X$ und $Y$ aus derselben Spalte. In der ersten Spalte ergibt das $1\cdot5=5$. Für $E[X^2]$ quadrierst du jedes $X$ einzeln. Anschließend gewichtest du jeden Wert mit $1/5$.
@table Produkte pro Szenario
Größe | 1 | 2 | 3 | 4 | 5 | Mittelwert
$X$ | 1 | 2 | 3 | 2 | 1 | 1,8
$Y$ | 5 | 4 | 3 | 2 | 3 | 3,4
$X^2$ | 1 | 4 | 9 | 4 | 1 | 3,8
$Y^2$ | 25 | 16 | 9 | 4 | 9 | 12,6
$XY$ | 5 | 8 | 9 | 4 | 3 | 5,8
@endtable
### 2. Varianzen und Kovarianz bestimmen
$$\operatorname{Var}(X)=3{,}8-1{,}8^2=0{,}56,\qquad \operatorname{Var}(Y)=12{,}6-3{,}4^2=1{,}04$$
$$\operatorname{Cov}(X,Y)=5{,}8-1{,}8\cdot3{,}4=-0{,}32$$
Die negative Kovarianz verringert bei positiven Gewichten die Varianz der Mischung. Sie gehört deshalb auch dann in die Rechnung, wenn die Aufgabe nur nach den Gewichten fragt.
### 3. Aus zwei Gewichten eine einzige Unbekannte machen
Sobald $a$ feststeht, erzwingt $a+b=1$ das zweite Gewicht $b=1-a$. Setze es in die Varianzformel ein. Jetzt kannst du wie bei einer gewöhnlichen Parabel nach $a$ ableiten.
$$\begin{aligned} g(a)&=0{,}56a^2-0{,}64a(1-a)+1{,}04(1-a)^2\\ &=2{,}24a^2-2{,}72a+1{,}04. \end{aligned}$$
### 4. Minimum bestimmen und einsetzen
$$g'(a)=4{,}48a-2{,}72=0\quad\Longrightarrow\quad a=\frac{2{,}72}{4{,}48}=\frac{17}{28}$$
Weil $g''(a)=4{,}48>0$ gilt, liegt dort das Minimum. Das zweite Gewicht ist $1-17/28=11/28$. Setze $a=17/28$ in $g$ ein, um auch die kleinste Varianz zu erhalten.
!$$a=\frac{17}{28}\approx0{,}607,\qquad b=\frac{11}{28}\approx0{,}393,\qquad g\!\left(\frac{17}{28}\right)=\frac{3}{14}\approx0{,}2143$$
@source Vorlage · PI24, reguläre Klausur, Aufgabe 4.

## Aufgabe 5 – Lokale Extrema und Hesse-Matrix
### Aufgabenstellung · 10 Punkte
Bestimme alle lokalen Extrema von $p(x,y)=x^3-y^3+2xy^2-x+2x^2$. Gib auch an, welche der übrigen kritischen Stellen Sattelpunkte sind.
@formulas
@rule Kritische Stellen finden
$$\nabla p(x,y)=\begin{pmatrix}p_x\\p_y\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}$$
@rule Kritische Stellen einordnen
$$H=\begin{pmatrix}p_{xx}&p_{xy}\\p_{xy}&p_{yy}\end{pmatrix},\qquad D=\det H=p_{xx}p_{yy}-p_{xy}^2$$
Bei $D>0$ ergibt $p_{xx}>0$ ein lokales Minimum und $p_{xx}<0$ ein lokales Maximum. Bei $D<0$ liegt ein Sattelpunkt vor. Bei $D=0$ brauchst du eine andere Prüfung.
@endformulas
### 1. Beide partiellen Ableitungen bilden
Bei $p_x$ bleibt $y$ konstant. Aus $2xy^2$ wird dabei $2y^2$. Bei $p_y$ bleibt $x$ konstant. Deshalb wird derselbe Term zu $4xy$.
$$p_x=3x^2+4x-1+2y^2,\qquad p_y=-3y^2+4xy=y(4x-3y)$$
### 2. Beide Fälle der zweiten Gleichung verfolgen
Ein Produkt ist null, sobald einer seiner Faktoren null ist. Aus $p_y=0$ entstehen also die zwei Fälle $y=0$ und $y=4x/3$. Löse sie einzeln. Wenn du durch $y$ teilst, verlierst du den gesamten Fall $y=0$.
#### Fall A · y ist null
$$p_x(x,0)=0\quad\Longrightarrow\quad 3x^2+4x-1=0$$
$$x=\frac{-2\pm\sqrt7}{3},\qquad y=0$$
#### Fall B · y ist vier Drittel von x
Setze $y=4x/3$ im Term $2y^2$ ein. Daraus wird $32x^2/9$. Zusammen mit $3x^2$ ergibt das $59x^2/9$. Multipliziere die ganze Gleichung mit 9.
$$\frac{59}{9}x^2+4x-1=0\quad\Longrightarrow\quad59x^2+36x-9=0$$
$$x=\frac{-18\pm 3\sqrt{95}}{59},\qquad y=\frac{4x}{3}$$
### 3. An allen vier Stellen die Hesse-Matrix testen
$$H(x,y)=\begin{pmatrix}6x+4&4y\\4y&4x-6y\end{pmatrix}$$
Beispiel für $x=(-2+\sqrt7)/3$ und $y=0$. Die beiden Diagonaleinträge sind ungefähr $5{,}292$ und $0{,}861$, die Nebendiagonale ist null. Ihre Determinante ist also positiv und $p_{xx}>0$. Damit ist diese Stelle ein lokales Minimum.
@table Klassifikation der vier kritischen Stellen
$(x,y)$ gerundet | $\det H$ | $p_{xx}$ | Typ | $p(x,y)$
$(0{,}215;\ 0)$ | 4,556 | 5,292 | Lokales Minimum | −0,113
$(-1{,}549;\ 0)$ | 32,777 | −5,292 | Lokales Maximum | 2,631
$(0{,}191;\ 0{,}254)$ | −4,952 | 5,143 | Sattelpunkt | −0,103
$(-0{,}801;\ -1{,}068)$ | −20,811 | −0,804 | Sattelpunkt | 0,961
@endtable
!$$\text{Ein lokales Minimum, ein lokales Maximum und zwei Sattelpunkte.}$$
@source Vorlage · PI24, reguläre Klausur, Aufgabe 5.

## Aufgabe 6 – Transportkosten minimieren
### Aufgabenstellung · 6 Punkte
Zwei Anbaugebiete beliefern zwei Empfänger. Die Tabelle zeigt Kosten je Einheit, Angebot und Bedarf. Stelle das lineare Optimierungsproblem (LOP) auf und finde den günstigsten Lieferplan. Der Parameter $p$ steht für die Liefermenge von $A_2$ nach $R_2$.
@table Kosten, Angebot und Bedarf
Anbaugebiet | $R_1$ | $R_2$ | Angebot
$A_1$ | 3 | 2 | 100
$A_2$ | 4 | 2 | 50
Bedarf | 75 | 75 | 150
@endtable
@formulas
@rule Transport als lineares Optimierungsproblem
$$\min C(X)=\sum_{i,j}c_{ij}x_{ij},\qquad x_{ij}\ge0$$
Bei ausgeglichenem Transport entsprechen die Zeilensummen dem Angebot und die Spaltensummen dem Bedarf. In einer $2\times2$-Tabelle bestimmt eine der vier Mengen die anderen drei.
@endformulas
### 1. Das Optimierungsproblem aus der Tabelle lesen
$x_{ij}$ ist die Menge von Anbieter $A_i$ zu Empfänger $R_j$. Multipliziere jede Menge mit den Kosten für genau diese Strecke und addiere die vier Produkte.
$$\min\ C=3x_{11}+2x_{12}+4x_{21}+2x_{22},\qquad x_{ij}\ge0$$
$$\begin{aligned} x_{11}+x_{12}&=100,& x_{21}+x_{22}&=50,\\ x_{11}+x_{21}&=75,& x_{12}+x_{22}&=75. \end{aligned}$$
### 2. Von einer Liefermenge zu den anderen drei gehen
Setze $x_{22}=p$. In der zweiten Zeile bleiben $50-p$ Einheiten für $R_1$. Der erste Empfänger braucht insgesamt 75. Also muss $A_1$ dorthin $75-(50-p)=25+p$ liefern. Von seinem Angebot bleiben noch $100-(25+p)=75-p$ für $R_2$.
$$X(p)=\begin{pmatrix}25+p&75-p\\50-p&p\end{pmatrix}$$
Alle vier Mengen müssen mindestens null sein. $p$ darf also bei 0 starten und höchstens 50 werden, weil sonst $50-p$ negativ wäre. Die übrigen beiden Mengen sind in diesem Intervall ebenfalls zulässig.
### 3. Die Kostenfunktion auswerten
$$C(p)=3(25+p)+2(75-p)+4(50-p)+2p=425-p$$
Jede zusätzliche Einheit $p$ senkt die Kosten um eine Geldeinheit. Wähle daher den größten erlaubten Wert $p=50$.
!$$X(50)=\begin{pmatrix}75&25\\0&50\end{pmatrix},\qquad C_{\min}=375\text{ Geldeinheiten}$$
Zur Kontrolle ergeben die Zeilensummen $100$ und $50$ und die Spaltensummen jeweils $75$.
@source Vorlage · PI24, reguläre Klausur, Aufgabe 6.

## Aufgabe 7 – Produktionsplanung mit dem Simplex
### Aufgabenstellung · 5 Punkte
Drei Produkte benötigen Zeit auf zwei Maschinen. Die Tabelle gibt den Zeitbedarf und den Erlös je Einheit an. Bestimme mit dem Simplexverfahren den Plan mit maximalem Erlös. Bruchteile sind erlaubt.
@table Zeitbedarf und Erlös je Einheit
Zeile | $P_1$ | $P_2$ | $P_3$ | Kapazität
Maschine 1 | 5 | 4 | 7 | 100
Maschine 2 | 2 | 6 | 3 | 90
Erlös in Euro | 10 | 15 | 12 | —
@endtable
@formulas
@rule Ungleichungen mit Schlupfvariablen als Gleichungen schreiben
$$Ax\le b \quad\Longrightarrow\quad Ax+s=b,\qquad x\ge0,\quad s\ge0$$
Jede Schlupfvariable misst die ungenutzte Kapazität einer Maschine.
@rule Pivotieren mit der Zielzeile in der Form cᵀx − Z
Eine Variable mit positivem Koeffizienten in der Zielzeile kann den Erlös erhöhen. Bilde für jede Zeile mit positivem Eintrag in ihrer Spalte den Quotienten aus rechter Seite $b$ und Spalteneintrag. Der kleinste Quotient gibt die Pivotzeile an. Teile sie durch das Pivotelement und mache die anderen Einträge in seiner Spalte zu null.
@endformulas
### 1. Variablen, Ziel und Kapazitäten festlegen
$x_j$ ist die Menge von Produkt $P_j$. Für Maschine 1 braucht jede Einheit von $P_1$ fünf Zeiteinheiten, jede von $P_2$ vier und jede von $P_3$ sieben. Zusammen dürfen sie höchstens 100 beanspruchen. Mit den beiden Schlupfvariablen $s_1,s_2$ entsteht das Starttableau.
$$\max Z=10x_1+15x_2+12x_3,\qquad x_1,x_2,x_3\ge0$$
$$5x_1+4x_2+7x_3+s_1=100,\qquad 2x_1+6x_2+3x_3+s_2=90,\qquad s_1,s_2\ge0$$
@table Starttableau
Basis | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $b$
$s_1$ | 5 | 4 | 7 | 1 | 0 | 100
$s_2$ | 2 | 6 | 3 | 0 | 1 | 90
Zielzeile | 10 | 15 | 12 | 0 | 0 | 0
@endtable
### 2. Erster Pivot in der Spalte von x₁
Die 10 in der Zielzeile ist positiv. Wir wählen $x_1$ wie in der Musterlösung. Wenn wir vorerst nur $x_1$ herstellen, erlaubt Maschine 1 höchstens $100/5=20$ Stück und Maschine 2 höchstens $90/2=45$ Stück. Maschine 1 begrenzt uns zuerst. Die 5 in ihrer Zeile ist somit das Pivotelement.
Teile die erste Zeile durch 5. Ziehe dann zweimal diese neue erste Zeile von der zweiten Zeile ab und zehnmal von der Zielzeile. So bleibt in der $x_1$-Spalte nur die 1 in der ersten Zeile.
@table Nach dem ersten Pivot
Basis | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $b$
$x_1$ | 1 | $4/5$ | $7/5$ | $1/5$ | 0 | 20
$s_2$ | 0 | $22/5$ | $1/5$ | $-2/5$ | 1 | 50
Zielzeile | 0 | 7 | −2 | −2 | 0 | −200
@endtable
### 3. Zweiter Pivot in der Spalte von x₂
In der Zielzeile ist jetzt nur der Koeffizient von $x_2$ positiv. Die Quotienten sind $20/(4/5)=25$ und $50/(22/5)=125/11\approx11{,}36$. Der zweite Quotient ist kleiner. Die zweite Zeile liefert also das Pivotelement $22/5$.
Teile die zweite Zeile durch $22/5$. Ziehe $4/5$ dieser neuen Zeile von der ersten Zeile ab und siebenmal die neue Zeile von der Zielzeile.
@table Optimales Tableau
Basis | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $b$
$x_1$ | 1 | 0 | $15/11$ | $3/11$ | $-2/11$ | $120/11$
$x_2$ | 0 | 1 | $1/22$ | $-1/11$ | $5/22$ | $125/11$
Zielzeile | 0 | 0 | $-51/22$ | $-15/11$ | $-35/22$ | $-3075/11$
@endtable
### 4. Produktionsplan und Erlös ablesen
Die Zielzeile hat keine positiven Koeffizienten mehr. Setze die Variablen außerhalb der Basis auf null, also $x_3=s_1=s_2=0$. Lies $x_1$ und $x_2$ rechts ab. In unserer Konvention steht dort in der Zielzeile $-Z$. Der Erlös ist daher positiv.
!$$(x_1,x_2,x_3)=\left(\frac{120}{11},\frac{125}{11},0\right),\qquad Z_{\max}=\frac{3075}{11}\text{ €}\approx279{,}55\text{ €}$$
Beide Schlupfvariablen sind null. Der optimale Plan nutzt also beide Maschinen vollständig aus.
@source Vorlage · PI24, reguläre Klausur, Aufgabe 7.

## Variante 1 – Diskrete Verteilung aus zwei Würfeln
### Aufgabenstellung
Zwei faire, unabhängige sechsseitige Würfel liefern $X_1,X_2$. Setze $X=|X_1-X_2|$. Bestimme die Wahrscheinlichkeitsfunktion, den Erwartungswert, die Varianz und zeichne die Verteilungsfunktion.
@formulas
@rule Diskrete Wahrscheinlichkeiten und Momente
$$p(k)=P(X=k),\qquad F(x)=P(X\le x)=\sum_{k\le x}p(k)$$
$$E[X]=\sum_k k\,p(k),\qquad E[X^2]=\sum_k k^2p(k),\qquad \operatorname{Var}(X)=E[X^2]-E[X]^2$$
@endformulas
### 1. Die möglichen Paare zählen
Das Paar $(1,3)$ hat denselben Abstand wie $(3,1)$. Beide sind eigene Ergebnisse, weil der erste und der zweite Würfel unterscheidbar sind. Insgesamt gibt es $6\cdot6=36$ gleich wahrscheinliche Paare.
Abstand 0 ergibt sich bei $(1,1),(2,2),\ldots,(6,6)$, also sechsmal. Für einen positiven Abstand $k$ gibt es $6-k$ Paare mit größerer Zahl beim zweiten Würfel und ebenso viele in der anderen Richtung. Für $k=2$ sind es zum Beispiel $2\cdot4=8$ Paare.
@table Wahrscheinlichkeiten der Abstände
Abstand $k$ | 0 | 1 | 2 | 3 | 4 | 5
Anzahl Paare | 6 | 10 | 8 | 6 | 4 | 2
$p(k)$ | $6/36$ | $10/36$ | $8/36$ | $6/36$ | $4/36$ | $2/36$
$F(k)$ | $6/36$ | $16/36$ | $24/36$ | $30/36$ | $34/36$ | $36/36$
@endtable
Die Anzahlen ergeben zusammen 36. Für alle anderen Werte ist $p(k)=0$.
### 2. Erwartungswert und Varianz als gewichtete Summen bilden
$$E[X]=\frac{0\cdot6+1\cdot10+2\cdot8+3\cdot6+4\cdot4+5\cdot2}{36}=\frac{35}{18}$$
$$E[X^2]=\frac{0^2\cdot6+1^2\cdot10+2^2\cdot8+3^2\cdot6+4^2\cdot4+5^2\cdot2}{36}=\frac{35}{6}$$
!$$E[X]=\frac{35}{18}\approx1{,}944,\qquad \operatorname{Var}(X)=\frac{35}{6}-\left(\frac{35}{18}\right)^2=\frac{665}{324}\approx2{,}052$$
### 3. Aus den aufsummierten Werten eine Treppe zeichnen
Bei $x=2$ zählt jeder Abstand bis einschließlich 2. Daher ist $F(2)=(6+10+8)/36=24/36$. Dieser Wert bleibt für $2\le x<3$ gleich. Erst bei $x=3$ kommt der nächste Sprung. Links von 0 ist die Treppe auf 0 und ab 5 auf 1.
@visual dice-cdf
@source Vorlage · PI22, reguläre Klausur, Aufgabe 1. Gegenstück zu Aufgabe 1 der Basisklausur mit diskreten statt stetigen Daten.

## Variante 2 – Zentraler Grenzwertsatz mit Tetraedern
### Aufgabenstellung · 4 Punkte
Fünf faire, unabhängige vierseitige Würfel liefern jeweils eine Zahl von 1 bis 4. Ihre Summe sei $S$. Schätze mit dem zentralen Grenzwertsatz $P(11\le S\le13)$.
@formulas
@rule Momente für einen gleichverteilten Würfel
$$E[X]=\frac{1+2+3+4}{4},\qquad E[X^2]=\frac{1^2+2^2+3^2+4^2}{4}$$
@rule Normaldichte für die Summe
$$f_N(z)=\frac{1}{\sigma_S\sqrt{2\pi}}\exp\!\left(-\frac{(z-\mu_S)^2}{2\sigma_S^2}\right)$$
@endformulas
### 1. Einen Würfel auswerten und dann auf fünf hochrechnen
Alle vier Werte tragen gleich viel bei. Für $E[X^2]$ werden die einzelnen Augenzahlen vor dem Mitteln quadriert.
$$E[X]=2{,}5,\qquad E[X^2]=7{,}5,\qquad \operatorname{Var}(X)=7{,}5-2{,}5^2=1{,}25$$
$$\mu_S=5\cdot2{,}5=12{,}5,\qquad \sigma_S^2=5\cdot1{,}25=6{,}25,\qquad \sigma_S=2{,}5$$
### 2. Die drei erlaubten ganzzahligen Summen erfassen
Das Ereignis enthält die drei Werte 11, 12 und 13. Die Musterlösung nähert die Wahrscheinlichkeit jedes dieser Werte über die Höhe der Normaldichte an. Jeder Wert steht für ein Intervall der Breite 1, etwa $[10{,}5,11{,}5]$ für 11. Die Dichte am Mittelpunkt mal 1 schätzt die Fläche dieses Intervalls.
$$f_N(k)=\frac{1}{2{,}5\sqrt{2\pi}}\exp\!\left(-\frac{(k-12{,}5)^2}{2\cdot 2{,}5^2}\right)$$
@table Beiträge zur Wahrscheinlichkeit
Summe $k$ | 11 | 12 | 13
Abstand zum Mittelwert | −1,5 | −0,5 | 0,5
$f_N(k)$ gerundet | 0,1333 | 0,1564 | 0,1564
@endtable
!$$P(11\le S\le13)\approx0{,}1333+0{,}1564+0{,}1564=0{,}4461\approx44{,}6\,\%$$
Mit integrierter Normalapproximation führen dieselben drei Intervalle zu den Grenzen $10{,}5$ und $13{,}5$. Diese Rechnung mit Stetigkeitskorrektur ergibt rund $44{,}4\,\%$.
@source Vorlage · PI23, reguläre Klausur, Aufgabe 3.

## Variante 3 – Lokale Extrema des Abstands zweier Kurven
### Aufgabenstellung · 10 Punkte
Bestimme die relativen Extrema des Abstands zwischen der Geraden $f(s)=(s,s+1)$ und der Kurve $g(t)=(t,t^3+1)$. Finde dazu alle kritischen Parameterpaare und prüfe die Hesse-Matrix.
@formulas
@rule Abstand als Funktion von zwei Parametern
$$d(s,t)^2=(f_1(s)-g_1(t))^2+(f_2(s)-g_2(t))^2$$
Die Quadratwurzel wächst auf $[0,\infty)$. Ein Minimum, Maximum oder Sattelpunkt des Abstandsquadrats hat daher dieselbe Einordnung für den Abstand.
@endformulas
### 1. Die Zielfunktion aufstellen
Wir dürfen einen Punkt auf der Geraden und einen Punkt auf der Kurve unabhängig auswählen. Darum brauchen wir $s$ und $t$ als getrennte Parameter. Die Differenz der ersten Koordinaten ist $s-t$. In der zweiten Differenz heben sich die beiden Einsen auf.
$$p(s,t)=d(s,t)^2=(s-t)^2+(s-t^3)^2$$
### 2. Beide Ableitungen bilden und zuerst nach s auflösen
$$p_s=2(s-t)+2(s-t^3)=4s-2t-2t^3$$
$$p_t=-2(s-t)-6t^2(s-t^3)=6t^5-6st^2+2t-2s$$
In $p_s=0$ kommt $s$ nur linear vor. Löse diese einfachere Gleichung zuerst. Dann bleibt in $p_t$ nur noch $t$ übrig.
$$4s-2t-2t^3=0\quad\Longrightarrow\quad s=\frac{t+t^3}{2}$$
### 3. Die Nullstellen nach dem Einsetzen finden
$$p_t\!\left(\frac{t+t^3}{2},t\right)=6t^5-3t^2(t+t^3)+2t-(t+t^3)$$
$$3t^5-4t^3+t=t(3t^4-4t^2+1)=t(t^2-1)(3t^2-1)$$
Der erste Faktor liefert $t=0$, der zweite liefert $t=\pm1$ und der dritte $t=\pm1/\sqrt3$. Setze jede Lösung in $s=(t+t^3)/2$ ein. Für $t=\pm1/\sqrt3$ gilt $t^2=1/3$, also $s=2t/3$.
### 4. Alle Stellen anhand der Hesse-Matrix einordnen
$$H(s,t)=\begin{pmatrix}4&-2-6t^2\\-2-6t^2&2-12st+30t^4\end{pmatrix}$$
Bei den beiden Vorzeichen eines Paares bleiben $t^2$, $t^4$ und $st$ gleich. Deshalb reicht jeweils eine Matrix. Weil $p_{ss}=4>0$, liefert eine positive Determinante ein Minimum. Eine negative Determinante liefert einen Sattelpunkt.
@table Hesse-Test an allen fünf kritischen Stellen
Kritische Paare $(s,t)$ | Hesse-Matrix | Determinante | Typ | $p=d^2$
$(-1,-1)$ und $(1,1)$ | $\left(\begin{smallmatrix}4&-8\\-8&20\end{smallmatrix}\right)$ | 16 | Minimum | 0
$(0,0)$ | $\left(\begin{smallmatrix}4&-2\\-2&2\end{smallmatrix}\right)$ | 4 | Minimum | 0
$t=\pm1/\sqrt3,\ s=2t/3$ | $\left(\begin{smallmatrix}4&-4\\-4&8/3\end{smallmatrix}\right)$ | $-16/3$ | Sattelpunkt | $2/27$
@endtable
### 5. Die Ergebnisse als Abstände interpretieren
An den drei Minima schneiden sich die Kurven. Der Abstand ist dort null und damit auch global minimal. An den beiden Sattelpunkten beträgt der Abstand $\sqrt{2/27}\approx0{,}272$. Unter den fünf kritischen Stellen gibt es kein lokales Maximum.
!$$\text{Drei Minima mit }d=0\quad\text{und zwei Sattelpunkte mit }d=\sqrt{2/27}.$$
@source Vorlage · PI23, reguläre Klausur, Aufgabe 6.
