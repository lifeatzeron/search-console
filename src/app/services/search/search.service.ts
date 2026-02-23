import { HttpClient, HttpEvent, HttpEventType } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, catchError, filter, finalize, map, tap } from "rxjs";

@Injectable({
	providedIn: 'root'
})

export class SearchService {
	isLoading$: BehaviorSubject<boolean>;
	progress$: BehaviorSubject<number>;

	constructor(private httpClient: HttpClient) {
		this.progress$ = new BehaviorSubject<number>(0);
		this.isLoading$ = new BehaviorSubject<boolean>(false);
	}

	search(text: string) {
		this.isLoading$.next(true);
		this.progress$.next(0);
		return this.httpClient.get(`https://openlibrary.org/search.json?q=${text}`, {
			observe: 'events',
			reportProgress: true
		}).pipe(
			tap((event: HttpEvent<any>) => {
				console.log(event)
				if (event.type === HttpEventType.DownloadProgress && event.total) {
					const percent = Math.round((100 * event.loaded) / event.total);
					this.progress$.next(percent);
				}

				if (event.type === HttpEventType.Response) {
					this.progress$.next(100);
				}
			}),
			filter(event => event.type === HttpEventType.Response),
			map((event) => event.body),
			finalize(() => this.isLoading$.next(false)),
		);
	}
}