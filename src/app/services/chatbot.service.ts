import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';


interface FAQ {
  Question: string;
}

interface FAQData {
  FAQs: FAQ[];
}
@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  private apiUrl = 'http://localhost:60825';
  private suggestUrl = 'http://localhost:60825/ChatGPTBotController/Suggest';
  private faqUrl = 'assets/Pumma_FAQ.json'; // path to your JSON file
  constructor(private http: HttpClient) {}

  askQuestion(question: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/ChatGPTBotController/Ask`, { question });
  }

 getSuggestions(query: string): Observable<string[]> {
    return this.http.get<FAQData>(this.faqUrl).pipe(
      map(data =>
        data.FAQs
          .map(f => f.Question)
          .filter(q => q.toLowerCase().includes(query.toLowerCase()))
      )
    );
  }

  uploadDocument(file: File): Observable<any> {
  const formData = new FormData();
  formData.append('file', file, file.name);
  return this.http.post(`${this.apiUrl}/ChatGPTBotController/uploadDocument`, formData);
}

}

