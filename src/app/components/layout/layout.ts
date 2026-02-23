import { Component } from "@angular/core";
import { Search } from "../search/search";

@Component({
	selector: 'app-layout',
	templateUrl: './layout.html',
	styleUrl: './layout.scss',
 imports: [Search]
})

export class Layout {

}