type Tag = ["Finalizada","En progreso","Nueva"];
type Content = {
  tag: Tag;
  name: string;
  description: string;
}
interface Task { 
  id: number;
  description: string;
  content: Content;
}