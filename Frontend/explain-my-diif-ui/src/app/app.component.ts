import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DiffInputComponent } from './components/diff-input/diff-input.component';
import { DiffOutputComponent } from './components/diff-output/diff-output.component';
import { ExplainDiffService } from './services/explain-diff.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DiffInputComponent, DiffOutputComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'explain-my-diif-ui';
  loading: boolean = false;
  error: string = '';
  result: any = null;

  constructor(private explainDiffService: ExplainDiffService) {}

  onSubmit(data: { before: string; after: string; context: string }) {
    this.loading = true;
    this.error = '';
    this.result = null;

    this.explainDiffService
      .expalinDiff(data.before, data.after, data.context)
      .subscribe({
        next: (res) => {
          this.result = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'unable to explain the difference.';
          this.loading = false;
        },
      });
  }
}
