# Calorie Counter / Brojač kalorija

## English

### Project overview

Calorie Counter is a small React application for tracking the calories consumed during the day. The user sets a daily calorie goal, adds meals, and monitors the total intake, remaining calories, and progress toward the goal.

### Main features

- Set a daily calorie goal, with a default value of 2000 calories.
- Add a meal with its name, calorie value, and meal type.
- Choose a meal type: breakfast, lunch, dinner, or snack.
- Validate the meal form:
  - the meal name cannot be empty;
  - the calorie value must be a number greater than zero.
- Display an error message when the input is invalid.
- Clear the form after a meal is added successfully.
- Display all added meals in a list.
- Delete individual meals.
- Display total calories, remaining calories, and the percentage of the daily goal reached.
- Mark the remaining calories in red when the daily goal is exceeded.
- Display calorie totals grouped by meal type.
- Provide a “New Day” button that removes all meals.
- Update the remaining calories and progress percentage immediately when the daily goal changes.

### React concepts practiced

This project is designed as a beginner React exercise. It focuses on:

- creating reusable components;
- passing data and functions through props;
- managing numbers, arrays, and objects with `useState`;
- handling events such as `onClick`, `onInput`, `onChange`, and form submission;
- rendering lists with `map`;
- building controlled form inputs;
- validating user input;
- using conditional rendering;
- understanding why changing a regular variable does not update the React view.

### Planned components

- `App` — stores the main application state and connects the other components;
- `MealForm` — collects and validates meal data;
- `MealList` — receives the meals through props and renders the list;
- `MealItem` — displays one meal and provides a delete action;
- a summary component — displays totals, remaining calories, and progress.

### Optional bonus features

- a progress bar toward the daily goal;
- protein, carbohydrate, and fat tracking;
- quick-add buttons for common foods, such as an apple or an egg.

---

## Srpski

### Opis projekta

Brojač kalorija je mala React aplikacija za praćenje unetih kalorija tokom dana. Korisnik postavlja dnevni cilj kalorija, dodaje obroke i prati ukupan unos, preostale kalorije i napredak u odnosu na cilj.

### Glavne funkcionalnosti

- Postavljanje dnevnog cilja kalorija, sa podrazumevanom vrednošću od 2000 kalorija.
- Dodavanje obroka sa nazivom, brojem kalorija i vrstom obroka.
- Izbor vrste obroka: doručak, ručak, večera ili užina.
- Validacija forme:
  - naziv obroka ne sme biti prazan;
  - broj kalorija mora biti broj veći od nule.
- Prikaz poruke o grešci kada podaci nisu ispravni.
- Pražnjenje forme nakon uspešnog dodavanja obroka.
- Prikaz svih dodatih obroka u listi.
- Brisanje pojedinačnih obroka.
- Prikaz ukupno unetih kalorija, preostalih kalorija i procenta ostvarenog cilja.
- Prikaz preostalih kalorija crvenom bojom kada je dnevni cilj prekoračen.
- Prikaz zbira kalorija po vrsti obroka.
- Dugme „Novi dan“ koje briše sve obroke.
- Trenutno ažuriranje preostalih kalorija i procenta kada se promeni dnevni cilj.

### React koncepti koji se vežbaju

Projekat je namenjen početnicima u React-u i fokusira se na:

- pravljenje komponenti koje se mogu ponovo koristiti;
- prosleđivanje podataka i funkcija kroz props;
- čuvanje brojeva, nizova i objekata pomoću `useState` hook-a;
- reagovanje na događaje kao što su `onClick`, `onInput`, `onChange` i slanje forme;
- prikazivanje lista pomoću `map` metode;
- pravljenje kontrolisanih input polja;
- validaciju podataka koje korisnik unosi;
- uslovno prikazivanje elemenata;
- razumevanje zašto promena obične promenljive ne osvežava React prikaz.

### Planirane komponente

- `App` — čuva glavni state aplikacije i povezuje ostale komponente;
- `MealForm` — prikuplja i proverava podatke o obroku;
- `MealList` — prima obroke kroz props i prikazuje listu;
- `MealItem` — prikazuje jedan obrok i omogućava njegovo brisanje;
- komponenta za pregled — prikazuje zbirove, preostale kalorije i napredak.

### Bonus funkcionalnosti

- traka napretka do dnevnog cilja;
- praćenje proteina, ugljenih hidrata i masti;
- brza dugmad za česte namirnice, kao što su jabuka ili jaje.
