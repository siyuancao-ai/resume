import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Myinfo } from './myinfo/myinfo';
import { Skill } from './skill/skill';
import { Project } from './project/project';
import { Blog } from './blog/blog';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'myinfo', component: Myinfo },
  { path: 'skill', component: Skill },
  { path: 'project', component: Project },
  { path: 'blog', component: Blog },
  { path: '**', redirectTo: '' }
];
