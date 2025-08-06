import { createClient } from '@supabase/supabase-js';

const URL = 'https://swjyfolxtjvusgilyvyn.supabase.co';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN3anlmb2x4dGp2dXNnaWx5dnluIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MjY3NTUsImV4cCI6MjA3MDAwMjc1NX0.ToKQND06fvqO-sAS8R2x_3Pg34aq1k4BxnTGuoJsuNA';

export const supabase = createClient(URL, API_KEY);