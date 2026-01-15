import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ExplainDiffService {
  private api_url = 'http://localhost:3000/api/explain-diff';

  constructor(private http: HttpClient) {}

  expalinDiff(before: string, after: string, context: string) {
    return this.http.post<any>(this.api_url, {
      before,
      after,
      context,
    });
  }
}
