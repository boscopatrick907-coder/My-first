# TypeScript & Angular — Sessions 6 to 10: my work

The Angular 22 app in this folder covers three sessions. I start from Session 6 (project and first component), build the Session 7 "Class directory" project (steps 1–8, exercises 6–10), then add Session 8 reactivity: search, filters, statistics and saving (steps 1–6, exercises 6–10). Session 9 formats the display with pipes, the Cameroonian locale and two directives (steps 1–7, exercises 6–10). Session 10 moves the data and its rules into a `Directory` service that App, Statistics, Counter and every card inject (steps 1–5, exercises 6–10).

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
| S8 steps 1–4: search, filtered list, statistics, failed only | `search`, `failedOnly`, `filteredStudents`, `passCount`, `classAverage` in `app.ts` |
| S8 step 5: `passed` computed | `carte/carte.ts` and `carte/carte.html` |
| S8 step 6: saving | `effect()` + `localStorage` in the `App` constructor |
| S8 #6: failed count | `failCount` in `app.ts` ("Failed: 1") |
| S8 #7: Clear button | `clear(query)` in `app.ts` / `app.html` |
| S8 #8: top student | `top` computed + `@if (top(); as m)` |
| S8 #9: console log | second `effect()` in the constructor |
| S8 #10: reset | `INITIAL_CLASS` constant + `reset()` + Reset button |
| S9 step 1: `uppercase`, `number:'1.2-2'` | `carte/carte.html`, average in `app.html` |
| S9 step 2: locale `en-CM` | `registerLocaleData` + `LOCALE_ID` in `app.config.ts` |
| S9 step 3: `percent`, `currency` | `passRate`, `totalFees` in `app.ts`; second `<p>` in `app.html` |
| S9 step 4: `date:'fullDate'` | `startDate` in `app.ts` ("Monday, 5 October 2026") |
| S9 step 5: custom pipe | `honours-pipe.ts`, used in `carte/carte.html` |
| S9 steps 6–7: hover directive with a colour input | `highlight.ts`; `appHighlight [color]` on the card |
| S9 #6: `json` pipe | `<pre>{{ students() \| json }}</pre>` at the bottom of `app.html` |
| S9 #7: initials pipe | `initials-pipe.ts` ("(AL)", "(AT)", "(GH)") |
| S9 #8: truncate pipe, chained | `truncate-pipe.ts`; `truncate:8 \| uppercase` in the card's `<h2>` |
| S9 #9: click-to-select directive | `selection.ts`; `appSelection` on the card |
| S9 #10: currency code | `currency:'XAF':'code'` (now in `statistics/statistics.html`) |
| S10 step 1: the service | `directory.ts` (`@Service()`); App uses `inject(Directory)` |
| S10 step 2: protect the data | `private readonly data` + `students = this.data.asReadonly()` |
| S10 step 3: computations in the service | `passCount`, `failCount`, `classAverage`, `passRate`, `totalFees` in `directory.ts` |
| S10 step 4: a 2nd component shares it | `statistics/` (`<app-statistics />` in `app.html`) |
| S10 step 5: the card uses the service | `carte.ts`: no more `output()`, `onRemove()` calls `directory.remove()` |
| S10 #6: remove all | `clear()` in `directory.ts`; "Remove all" button in `app.html` |
| S10 #7: top student | `top` computed in `directory.ts`; `@if (directory.top(); as m)` in `statistics.html` |
| S10 #8: a service that uses another one | `logbook.ts`; Directory records "Added: …" / "Removed: …"; "History" list in `app.html` |
| S10 #9: two counters | `counter/`; `<app-counter />` above and below the list |
| S10 #10: change an average | `changeAverage(id, delta)` in `directory.ts` (0 to 20); −1 / +1 buttons on the card (they replace the Session 7 `bonus` output) |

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

## Session 8 — theory

**1. `set()` vs `update()`**
`set(v)` replaces the value with a new one, without looking at the old one: `search.set(query.value)`. `update(f)` computes the new value from the old one: `students.update((list) => list.filter((e) => e.id !== id))`.

**2. A property changed by `setInterval` stays at 0**
The project is zoneless: Angular no longer watches timers or requests, so nothing tells it that a plain property changed. It only redraws after a template event (a click) or when a signal read by the template changes. The fix is to make the property a signal, `seconds = signal(0)`, change it with `this.seconds.update((n) => n + 1)`, and read `{{ seconds() }}` in the template.

**3. Why `this.passCount.set(5)` doesn't compile**
`computed()` returns a read-only `Signal<number>`, which has no `set()` or `update()`. Its value always comes from the signals it reads. You get **TS2339: Property 'set' does not exist on type 'Signal<number>'**. To change it, you change the signals it depends on (`students`).

**4. When is `filteredStudents` recomputed?**
When one of the signals it reads changes, and only the next time someone reads it (the result is cached in between). At the end of step 4 its three dependencies are `search()`, `students()` and `failedOnly()`.

**5. `computed` vs `effect`**
`computed` derives a value from other signals; it is read-only and cached. `effect` runs an action outside the view (saving to `localStorage`, logging) every time a signal it reads changes, and returns nothing. `passCount` is a value, so `computed` is the right tool. With an `effect` you would need an extra signal that the effect writes into, which is more code, can run in the wrong order or loop, and makes the value writable from anywhere.

## Session 9 — theory

**1. Does a pipe change the value stored in the class?**
No. A pipe only changes what is displayed. With `{{ student().name | uppercase }}` the card shows "ADA LOVELACE", but `student().name` is still "Ada Lovelace": the search, `localStorage` and the `json` dump at the bottom of the page all still see the original name.

**2. `number:'1.2-2'`**
At least 1 digit before the decimal point, and at least 2 and at most 2 digits after it. `{{ 7 | number:'1.2-2' }}` shows **7.00** in en-CM.

**3. Error NG8004**
The template uses a pipe that the standalone component didn't import ("No pipe found with name 'uppercase'"). The fix has two parts: the TypeScript `import { UpperCasePipe } from '@angular/common';` at the top of the file, and `UpperCasePipe` in the `imports: [...]` array of `@Component`.

**4. Component, attribute directive, pipe**
A component (`@Component`) is a piece of the page with its own template: `<app-carte>`. An attribute directive (`@Directive`) adds behaviour to an existing element, without a template: `<div appHighlight>`. A pipe (`@Pipe`) transforms a value for display: `{{ x | honours }}`. A component is really a directive that has a template.

**5. `'(mouseenter)'` and `'[style.background]'` in `host`**
`'(mouseenter)'` listens for the mouse entering the host element (the element carrying the directive) and runs `active.set(true)`. `'[style.background]'` binds the host's CSS `background` to an expression: the colour while `active()` is true, nothing otherwise. Because `active` is a signal, the background updates as soon as it changes.

## Session 10 — theory

**1. Why move the student list from App to a service?**
App is a display component; the list and its rules (add, remove, statistics, saving) are data and business logic. In a service, any component can use them directly with `inject()`, instead of receiving the list through `input()` and sending actions back through `output()`. In this project, **Statistics** reads the figures and **Carte** removes a student or changes an average by itself (Counter benefits too).

**2. What does `@Service()` do?**
It declares a class as a service: Angular creates a single instance of it for the whole application, and gives that instance to whoever calls `inject()`. Before Angular 22 the same thing was written `@Injectable({ providedIn: 'root' })`.

**3. Where can `inject()` be called?**
Only in an injection context: a field initializer (`directory = inject(Directory)`), a constructor, a factory function or a function passed to `runInInjectionContext`. A method such as `add()` runs later, when the user clicks, after Angular has finished building the component, so there is no injection context any more and Angular throws **NG0203** at runtime (the code still compiles).

**4. `private` and `asReadonly()` in Directory**
`private` hides the writable signal `data`, so only the service's own methods can call `set()`/`update()`. `asReadonly()` publishes a read-only version, `students`, that components can read but not change: they must go through `add()`, `remove()`, `changeAverage()`… If App calls `this.directory.students.set([])` it doesn't compile: **TS2339: Property 'set' does not exist on type 'Signal<Student[]>'**.

**5. App, Statistics and three cards inject Directory: how many instances?**
**One**: `@Service()` makes it a singleton, and every `inject(Directory)` returns that same object. You can check in the browser: add a student and both counters, the statistics and the list all change at the same moment; click Remove on a card and the figures change too. (In `directory.spec.ts`, the test "should be the same instance everywhere" checks `TestBed.inject(Directory)` twice with `toBe`.)
