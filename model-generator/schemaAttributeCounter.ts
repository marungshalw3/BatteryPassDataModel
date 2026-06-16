import fs from 'fs';
import path from 'path';
const __dirname = import.meta.dirname;

 class AttributeCounter {
    private attributeCounts: Record<string, number> = {};

    constructor() {
        console.log("Initializing AttributeCounter...");
        this.loadCounts();
    }

    private loadCounts() {
        console.log("Loading attribute counts...");
        const filePath = path.join(__dirname, '..', 'BatteryPass', 'passport1.3.json');
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf-8');
            this.attributeCounts = JSON.parse(data);
            console.log("Total attributes:", this.count(this.attributeCounts));
        } else {
            console.warn('Attribute counts file not found. Starting with empty counts.');
        }
    }

    private count(jsondata: any) {
        let localCount = 0
         Object.keys(jsondata).forEach(key => {
            if (typeof jsondata[key] === 'object' && jsondata[key] !== null) {
                if(Array.isArray(jsondata[key])) {
                    jsondata[key].forEach((item: any) => {
                        // Only recurse into object/array items; a primitive (e.g. a
                        // string) is ONE attribute. Object.keys("foo") would otherwise
                        // enumerate character indices and over-count.
                        if (item !== null && typeof item === 'object') localCount += this.count(item);
                        else localCount++;
                    });
                } else {
                    localCount += this.count(jsondata[key]);
                }
            } else {
                localCount++;
            }
        });
        return localCount;
        
    }


  
    public getAttributeCount(attributeName: string): number {
        return this.attributeCounts[attributeName] || 0;
    }
}

new AttributeCounter();