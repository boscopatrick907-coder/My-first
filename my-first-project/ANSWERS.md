# TypeScript & Angular — Sessions 6 and 7: my work

The Angular 22 app in this folder covers both sessions. I start from Session 6 (project and first component) and then build the Session 7 "Class directory" project, steps 1–8 plus hands-on exercises 6–10.

## Run it

```bash
cd my-first-project
npm install
ng serve --open      # http://localhost:4200/
ng test --watch=false
```

## Where each hands-on exercise is

| Exercise | Where |
|---|---|
| S6 #6–#8: environment, `ng new`, `ng serve` | This project: Angular CLI 22.3, Node 22.23 |
| S6 #9: `ng g c carte-profil` | `src/app/carte-profil/` (class `CarteProfil`, selector `app-carte-profil`) |
| S6 #10: display your component | `nom = signal(...)` in `carte-profil.ts`; `<app-carte-profil />` in `app.html` |
| S7 steps 1–8 | `student.ts`, `app.ts`, `app.html`, `carte/` |
| S7 #6: class average | `classAverage()` in `app.ts` (shows 13.67/20 at start) |
| S7 #7: add with Enter | `(keyup.enter)="add(field)"` in `app.html` |
| S7 #8: +1 button | `bonus = output<number>()` in `carte.ts`; `addPoint()` in `app.ts` |
| S7 #9: class is full | `[disabled]="students().length >= 5"` in `app.html` |
| S7 #10: honours | `@if / @else if` chain in `carte/carte.html` |

---

## Session 6 — theory

**1. What is Angular?**
Angular is a complete web framework made and maintained by Google. You write Angular apps in TypeScript. It comes "batteries included": a router for navigation, form handling, an HTTP client, testing tools and the CLI (`ng`) to create, serve and build projects.

**2. What is a SPA?**
A single-page application loads one HTML page once. After that, JavaScript (Angular) rewrites the content in the browser. On a classic site, each link asks the server for a new page and the browser reloads everything. In a SPA, the router only swaps the content, so navigation is fast and has no full reload.

**3. TypeScript and Angular?**
Angular itself is written in TypeScript, and you write your app in TypeScript too. Part I taught what Angular uses everywhere: classes (components), interfaces (data models like `Student`), types/generics (`signal<Student[]>`) and decorators (`@Component`). Without that, Angular code can't be read.

**4. Role of each file**
- `index.html`: the host page; it contains the `<app-root>` tag.
- `main.ts`: the entry point; `bootstrapApplication(App, appConfig)` starts the app.
- `app.config.ts`: the app-wide providers (router, error listeners…).
- `app.ts`: the root component `App` (decorator, template, class).

**5. Standalone and zoneless**
- Standalone: each component lists its own dependencies in `imports`, so you don't need NgModules.
- Zoneless: Angular updates the screen when signals change, without Zone.js, so there is less overhead.

## Session 7 — theory

**1. The three binding syntaxes**
- `{{ expr }}` (interpolation): class → view, as text.
- `[property]="expr"` (property binding): class → view, into an element property.
- `(event)="stmt"` (event binding): view → class.

**2. Why `track` is mandatory in `@for`**
`track` gives each item an identity, for example `e.id`. Angular uses it to re-render only the items that changed, instead of rebuilding the whole list. If you leave it out, compilation fails with **NG5002: @for loop must have a "track" expression**.

**3. `disabled="false"` vs `[disabled]="false"`**
- `disabled="false"` is a plain HTML attribute. The attribute is present, so the button is **disabled** whatever its text says.
- `[disabled]="false"` is a property binding. Angular evaluates the expression to the boolean `false`, so the button stays **enabled**.

**4. What `$event` contains in `(removeClick)="remove($event)"`**
`$event` holds the value the child emitted. Here it is the student's `id` (a `number`), sent by `this.removeClick.emit(this.student().id)` in `Carte.onRemove()`.

**5. `input()` / `output()` between App and Carte**
`input()` brings data down from parent to child: App passes each `Student` with `[student]="e"`. `output()` sends events up from child to parent: Carte emits `removeClick` or `bonus` with an id. Carte doesn't change the list because the list belongs to App, in its `students` signal. If App is the only place that changes the data, the data has one source of truth, Carte stays reusable and only displays its data, and the counter and average stay correct.
