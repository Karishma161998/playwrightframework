/* 1 2 3  
   4 5 6  
   7 8 9  */ 


for(let i=1;i<10;i++)
{
    process.stdout.write(i+' ');
    if(i%3==0)
    {
        console.log(' ');
    }
}