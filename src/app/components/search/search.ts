import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField, MatLabel, MatSuffix, MatHint, MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { SearchService } from '../../services/search/search.service';
import { finalize, map, Observable, of, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
	selector: 'app-search',
	templateUrl: './search.html',
	styleUrl: './search.scss',
	imports: [
		MatFormFieldModule,
		MatInputModule,
		MatIconModule,
		MatButtonModule,
		ReactiveFormsModule,
		AsyncPipe,
		MatTableModule,
		MatProgressBarModule
	],
})
export class Search implements OnInit {
	searchForm: FormGroup;
	isLoading$: Observable<boolean>;
	progress$: Observable<number>;
	displayedColumns: string [] = ['name', 'year']

	booksDetails: any[] = [];

	constructor(private searchService: SearchService) {
		this.searchForm = new FormGroup({
			text: new FormControl()
		});

		this.isLoading$ = this.searchService.isLoading$;
		this.progress$ = this.searchService.progress$
		// .pipe(tap(value => console.log(value)));
	}

	ngOnInit(): void {

	}

	onSearch(): void {
		const searchText = this.searchForm.get('text')?.value;

		this.searchService.search(searchText).pipe(
			tap((res: any) => console.log(res)),
			map((res: any) => res.docs),
			map((books) => books.map((book: any) => ({
				author_name: book.author_name,
				first_publish_year: book.first_publish_year
			}))),
			tap((res) => this.booksDetails = res)
		).subscribe();
	}
}