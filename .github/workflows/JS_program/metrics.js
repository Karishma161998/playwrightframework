/* 1 0 0 
   0 1 0 
   0 0 1  */


for(i=1;i<=3;i++)
{
    for(j=1;j<=3;j++)
    {
        if(i==j)
        {
            process.stdout.write(1+' ');
        }
        else
        {
            process.stdout.write(0+' ');
        }
        
    }

    console.log();
}