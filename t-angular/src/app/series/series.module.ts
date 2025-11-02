import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SerieListComponent } from './serie-list/serie-list.component';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    SerieListComponent
  ],
  imports: [
    CommonModule,
    HttpClientModule
  ],
  exports: [
    SerieListComponent
  ]
})
export class SeriesModule { }
