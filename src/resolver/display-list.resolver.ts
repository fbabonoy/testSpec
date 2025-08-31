// src/app/resolvers/display-list.resolver.ts
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { DisplayListService } from '../service/display-list.service';
import { map, tap } from 'rxjs/operators';

export const displayListResolver: ResolveFn<any> = () => {
  return inject(DisplayListService).getDisplayListData(3,10).pipe(
    tap(data => {
      console.log("pokemon data: " + data)
    }),
    map(result => result.data) // Adjust based on your query result structure
  );
};
