export interface Achievement {
  title: string;
  description: string;
  image: string;
  link?: string;
}

export const achievements: Achievement[] = [
  {
    title: "Student Success",
    description: "10,000+ graduates worldwide with successful career transitions",
    image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    link: "https://edubeam.com/success-stories"
  },
  {
    title: "Industry Recognition",
    description: "50+ awards for educational excellence and innovation",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    link: "https://edubeam.com/awards"
  },
  {
    title: "Global Reach",
    description: "Students from 100+ countries learning together",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    link: "https://edubeam.com/global"
  },
  {
    title: "Expert Instructors",
    description: "500+ industry professionals sharing real-world knowledge",
    image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    link: "https://edubeam.com/instructors"
  }
];
